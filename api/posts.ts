/**
 * /api/posts: website posts sent by InstaBot.
 *
 *   GET                 -> { reels, updates } for the page
 *   GET ?cover=<name>   -> a cover image
 *   POST                -> a signed message from the bot:
 *       { type: 'cover', image: <base64 JPEG> }              -> { cover: <name> }
 *       { type: 'sync', reels, updates, removeCovers }       -> { ok: true }
 *
 * The bot always sends the complete list, so a missed message fixes itself on
 * the next one. Everything is kept in a private Vercel Blob store.
 *
 * Environment variables: WEBSITE_SYNC_SECRET (same value as in the bot), plus
 * the ones Vercel adds when a private Blob store is connected to the project.
 */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { del, get, put } from '@vercel/blob';
import { dangerouslyDeleteByTag } from '@vercel/functions';

const PROFILE_URL = 'https://www.instagram.com/cybersecurity_community_bit/';
const MAX_REELS = 3;
const MAX_UPDATES = 4;
const MAX_TITLE = 100;
const MAX_SUMMARY = 300;
const MAX_BODY_CHARS = 4_200_000; // Vercel rejects bodies over 4.5 MB
const MAX_CLOCK_SKEW_SECONDS = 300;
const MIN_SECRET_LENGTH = 32;
const COVER_NAME = /^[a-f0-9]{32}\.jpg$/;
const LIST_TAG = 'community-posts';
const COVER_TAG = 'community-covers';

export interface PostStore {
  readList(): Promise<string | null>;
  writeList(text: string): Promise<void>;
  readCover(name: string): Promise<BodyInit | null>;
  writeCover(name: string, bytes: Buffer): Promise<void>;
  deleteCovers(names: string[]): Promise<void>;
  clearCache(tags: string[]): Promise<void>;
}

interface StoredPost {
  id: string;
  title: string;
  summary: string;
  permalink: string;
  publishedAt: string;
  isVideo: boolean;
  cover: string | null;
}

const blobStore: PostStore = {
  async readList() {
    const result = await get('posts.json', { access: 'private', useCache: false });
    return result?.statusCode === 200 ? new Response(result.stream).text() : null;
  },
  async writeList(text) {
    await put('posts.json', text, {
      access: 'private',
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 60,
    });
  },
  async readCover(name) {
    const result = await get(`covers/${name}`, { access: 'private' });
    return result?.statusCode === 200 ? result.stream : null;
  },
  async writeCover(name, bytes) {
    await put(`covers/${name}`, bytes, {
      access: 'private',
      allowOverwrite: true,
      contentType: 'image/jpeg',
    });
  },
  async deleteCovers(names) {
    await del(names.map((name) => `covers/${name}`));
  },
  async clearCache(tags) {
    await dangerouslyDeleteByTag(tags);
  },
};

class BadRequest extends Error {}

function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...headers,
    },
  });
}

/** CDN keeps the response until the bot's next message clears the tag. */
function cdnHeaders(tag: string, seconds: number): Record<string, string> {
  return {
    'Vercel-CDN-Cache-Control': `public, max-age=${seconds}`,
    'Vercel-Cache-Tag': tag,
  };
}

function isSigned(request: Request, body: string, secret: string): boolean {
  const timestamp = request.headers.get('x-instabot-timestamp') ?? '';
  const signature = request.headers.get('x-instabot-signature') ?? '';
  if (!/^\d{1,12}$/.test(timestamp) || !/^[a-f0-9]{64}$/.test(signature)) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > MAX_CLOCK_SKEW_SECONDS) return false;
  const expected = createHmac('sha256', secret).update(`${timestamp}.${body}`).digest();
  return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

function text(value: unknown, field: string, max: number): string {
  if (typeof value !== 'string') throw new BadRequest(`${field} must be text`);
  const clean = value.replace(/\s+/g, ' ').trim();
  if (Array.from(clean).length > max) throw new BadRequest(`${field} is too long`);
  return clean;
}

function parsePost(value: unknown): StoredPost {
  if (typeof value !== 'object' || value === null) throw new BadRequest('post must be an object');
  const post = value as Record<string, unknown>;

  const id = text(post.id, 'id', 64);
  if (!/^[\w-]+$/.test(id)) throw new BadRequest('id is invalid');
  const title = text(post.title, 'title', MAX_TITLE);
  if (!title) throw new BadRequest('title is required');

  let permalink = PROFILE_URL;
  if (post.permalink != null) {
    permalink = text(post.permalink, 'permalink', 300);
    if (!/^https:\/\/www\.instagram\.com\/[\w./?=&%-]*$/.test(permalink)) {
      throw new BadRequest('permalink must be an Instagram link');
    }
  }

  const time = Date.parse(text(post.publishedAt, 'publishedAt', 40));
  if (Number.isNaN(time)) throw new BadRequest('publishedAt is invalid');
  if (post.cover != null && !COVER_NAME.test(String(post.cover))) {
    throw new BadRequest('cover is invalid');
  }

  return {
    id,
    title,
    summary: text(post.summary ?? '', 'summary', MAX_SUMMARY),
    permalink,
    publishedAt: new Date(time).toISOString(),
    isVideo: post.isVideo === true,
    cover: post.cover == null ? null : String(post.cover),
  };
}

function parseList(value: unknown, field: string, max: number): StoredPost[] {
  if (!Array.isArray(value)) throw new BadRequest(`${field} must be a list`);
  if (value.length > max) throw new BadRequest(`${field} can have at most ${max} posts`);
  return value.map(parsePost);
}

function toPublic({ cover, ...post }: StoredPost) {
  return { ...post, thumbnail: cover ? `/api/posts?cover=${cover}` : '' };
}

export async function handleGet(request: Request, store: PostStore): Promise<Response> {
  const cover = new URL(request.url).searchParams.get('cover');
  try {
    if (cover !== null) {
      const body = COVER_NAME.test(cover) ? await store.readCover(cover) : null;
      if (!body) return json({ error: 'not_found' }, 404);
      return new Response(body, {
        headers: {
          'Content-Type': 'image/jpeg',
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': 'public, max-age=86400',
          ...cdnHeaders(COVER_TAG, 31_536_000),
        },
      });
    }
    const stored = await store.readList();
    const list = stored
      ? (JSON.parse(stored) as { reels: StoredPost[]; updates: StoredPost[] })
      : { reels: [], updates: [] };
    return json(
      { reels: list.reels.map(toPublic), updates: list.updates.map(toPublic) },
      200,
      { 'Cache-Control': 'public, max-age=0, must-revalidate', ...cdnHeaders(LIST_TAG, 3600) },
    );
  } catch (error) {
    console.error('Could not read website posts:', error);
    return json({ error: 'storage_unavailable' }, 502);
  }
}

export async function handlePost(
  request: Request,
  store: PostStore,
  secret: string | undefined,
): Promise<Response> {
  if (!secret || secret.length < MIN_SECRET_LENGTH) {
    return json({ error: 'WEBSITE_SYNC_SECRET is missing or too short on the website' }, 503);
  }
  const body = await request.text();
  if (body.length > MAX_BODY_CHARS) return json({ error: 'message is too large' }, 413);
  if (!isSigned(request, body, secret)) return json({ error: 'invalid signature' }, 401);

  try {
    let message: Record<string, unknown>;
    try {
      message = Object(JSON.parse(body)) as Record<string, unknown>;
    } catch {
      throw new BadRequest('body must be JSON');
    }

    if (message.type === 'cover') {
      const bytes = Buffer.from(typeof message.image === 'string' ? message.image : '', 'base64');
      if (bytes.subarray(0, 3).toString('hex') !== 'ffd8ff') {
        throw new BadRequest('image must be a JPEG');
      }
      // Named by content, so a given address always shows the same image.
      const name = `${createHash('sha256').update(bytes).digest('hex').slice(0, 32)}.jpg`;
      await store.writeCover(name, bytes);
      return json({ cover: name });
    }

    if (message.type === 'sync') {
      const reels = parseList(message.reels, 'reels', MAX_REELS);
      const updates = parseList(message.updates, 'updates', MAX_UPDATES);
      const removeCovers = message.removeCovers ?? [];
      if (
        !Array.isArray(removeCovers) ||
        removeCovers.length > 500 ||
        !removeCovers.every((name) => typeof name === 'string' && COVER_NAME.test(name))
      ) {
        throw new BadRequest('removeCovers is invalid');
      }
      const inUse = new Set([...reels, ...updates].map((post) => post.cover));
      const unused = (removeCovers as string[]).filter((name) => !inUse.has(name));

      await store.writeList(JSON.stringify({ reels, updates }));
      if (unused.length > 0) await store.deleteCovers(unused);
      try {
        await store.clearCache(unused.length > 0 ? [LIST_TAG, COVER_TAG] : [LIST_TAG]);
      } catch (error) {
        // The list is saved; the page catches up when the cache expires (1 hour).
        console.error('Could not clear the CDN cache:', error);
      }
      return json({ ok: true });
    }
    throw new BadRequest('unknown message type');
  } catch (error) {
    if (error instanceof BadRequest) return json({ error: error.message }, 400);
    console.error('Could not save website posts:', error);
    return json({ error: 'storage_unavailable' }, 502);
  }
}

export async function GET(request: Request): Promise<Response> {
  return handleGet(request, blobStore);
}

export async function POST(request: Request): Promise<Response> {
  return handlePost(request, blobStore, process.env.WEBSITE_SYNC_SECRET);
}
