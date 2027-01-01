/**
 * GET /api/reels — the newest approved Instagram Reels for "Learn in a minute".
 *
 * Runs on the server only, so the access token never reaches the browser.
 * Only videos whose caption contains the approval hashtag are returned.
 *
 * Environment variables (Vercel -> Settings -> Environment Variables):
 * The first three match the names and defaults used by Insta-post-bot.
 *   IG_ACCESS_TOKEN    required, long-lived token (usually expires after 60 days)
 *   IG_API_HOST        graph.facebook.com (default) or graph.instagram.com
 *   IG_USER_ID         required for graph.facebook.com
 *   IG_REELS_HASHTAG   optional, defaults to LearnInAMinute
 */
declare const process: { env: Record<string, string | undefined> };

const API_VERSION = 'v27.0';
const DEFAULT_HASHTAG = 'LearnInAMinute';
const MAX_REELS = 3;
const MAX_TITLE_LENGTH = 70;

interface InstagramMedia {
  id?: string;
  caption?: string;
  media_type?: string;
  permalink?: string;
  thumbnail_url?: string;
  timestamp?: string;
}

function json(body: unknown, status: number, cacheControl: string): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
    },
  });
}

function hasHashtag(caption: string, hashtag: string): boolean {
  const wanted = hashtag.replace(/^#/, '').toLowerCase();
  const tags = caption.match(/#[\p{L}\p{N}_]+/gu) ?? [];
  return tags.some((tag) => tag.slice(1).toLowerCase() === wanted);
}

/** First caption line that still has text once hashtags are removed. */
function titleFromCaption(caption: string): string {
  const title =
    caption
      .split('\n')
      .map((line) => line.replace(/#[\p{L}\p{N}_]+/gu, '').replace(/\s+/g, ' ').trim())
      .find((line) => /[\p{L}\p{N}]/u.test(line)) ?? 'Watch our latest Reel';
  const chars = Array.from(title);
  return chars.length > MAX_TITLE_LENGTH
    ? `${chars.slice(0, MAX_TITLE_LENGTH - 1).join('').trimEnd()}…`
    : title;
}

function isInstagramLink(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'www.instagram.com';
  } catch {
    return false;
  }
}

export function selectReels(media: InstagramMedia[], hashtag: string) {
  return media
    .filter(
      (item) =>
        item.media_type === 'VIDEO' &&
        hasHashtag(item.caption ?? '', hashtag) &&
        isInstagramLink(item.permalink ?? '') &&
        !Number.isNaN(Date.parse(item.timestamp ?? '')),
    )
    .sort((a, b) => Date.parse(b.timestamp!) - Date.parse(a.timestamp!))
    .slice(0, MAX_REELS)
    .map((item) => ({
      id: String(item.id),
      title: titleFromCaption(item.caption ?? ''),
      permalink: item.permalink!,
      thumbnail: item.thumbnail_url ?? '',
      // Instagram sends "+0000", which some browsers cannot parse.
      publishedAt: new Date(item.timestamp!).toISOString(),
    }));
}

export async function GET(): Promise<Response> {
  const token = process.env.IG_ACCESS_TOKEN?.trim();
  const host =
    process.env.IG_API_HOST?.trim() === 'graph.instagram.com'
      ? 'graph.instagram.com'
      : 'graph.facebook.com';
  const userId =
    process.env.IG_USER_ID?.trim() || (host === 'graph.instagram.com' ? 'me' : '');
  if (!token || !/^(me|\d+)$/.test(userId)) {
    return json({ error: 'not_configured' }, 503, 'no-store');
  }

  const url = new URL(`https://${host}/${API_VERSION}/${userId}/media`);
  url.searchParams.set('fields', 'id,caption,media_type,permalink,thumbnail_url,timestamp');
  url.searchParams.set('limit', '50');
  url.searchParams.set('access_token', token);

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) {
      // Never log the request URL: it contains the token.
      console.error(`Instagram API returned HTTP ${response.status}`);
      return json({ error: 'upstream_error' }, 502, 'no-store');
    }
    const payload = (await response.json()) as { data?: InstagramMedia[] };
    const hashtag = process.env.IG_REELS_HASHTAG || DEFAULT_HASHTAG;
    return json(
      { reels: selectReels(payload.data ?? [], hashtag) },
      200,
      'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    );
  } catch {
    console.error('Instagram API request failed or timed out');
    return json({ error: 'upstream_error' }, 502, 'no-store');
  }
}
