import fs from 'node:fs/promises';
import path from 'node:path';
import { loadEnv, type Plugin } from 'vite';
import type { PostStore } from '../api/posts';

/**
 * Runs /api/posts during `npm run dev`, keeping posts in .local-posts/ instead
 * of Vercel Blob. Shows sample posts until a bot has sent something. Never part
 * of a build.
 */
const PROFILE_URL = 'https://www.instagram.com/cybersecurity_community_bit/';

const sample = (id: number, title: string, image: string, date: string, isVideo = false) => ({
  id: `sample-${id}`,
  title: `Sample: ${title}`,
  permalink: PROFILE_URL,
  thumbnail: `/images/${image}`,
  publishedAt: `${date}T12:30:00.000Z`,
  summary: '',
  isVideo,
});

const SAMPLES = {
  reels: [
    sample(3, 'Fake links', 'weekly-quiz-1.jpeg', '2026-12-31', true),
    sample(2, 'Open ports', 'event-photo.jpeg', '2026-12-24', true),
    sample(1, 'Linux basics', 'team-photo.jpeg', '2026-12-17', true),
  ],
  updates: [
    {
      ...sample(14, 'Weekly Quiz results', 'weekly-quiz-1.jpeg', '2026-12-31'),
      summary:
        'A short summary of the week goes here, taken from the post caption or typed in the bot.',
    },
    sample(13, 'Workshop recap', 'team-photo.jpeg', '2026-12-24'),
    sample(12, 'Scam alert', 'event-photo.jpeg', '2026-12-17'),
    sample(11, 'CTF announcement', 'shield-photo.jpeg', '2026-12-10'),
  ],
};

function fileStore(dir: string): PostStore {
  const read = (name: string) => fs.readFile(path.join(dir, name)).catch(() => null);
  const write = async (name: string, data: string | Buffer) => {
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, name), data);
  };
  return {
    readList: async () => (await read('posts.json'))?.toString('utf8') ?? null,
    writeList: (text) => write('posts.json', text),
    readCover: async (name) => {
      const bytes = await read(name);
      return bytes && new Uint8Array(bytes);
    },
    writeCover: write,
    deleteCovers: async (names) => {
      await Promise.all(names.map((name) => fs.rm(path.join(dir, name), { force: true })));
    },
    clearCache: async () => {},
  };
}

export function localPosts(): Plugin {
  return {
    name: 'local-posts',
    apply: 'serve',
    configureServer(server) {
      const { root, mode } = server.config;
      const secret = loadEnv(mode, root, 'WEBSITE_').WEBSITE_SYNC_SECRET;
      const store = fileStore(path.join(root, '.local-posts'));

      server.middlewares.use('/api/posts', async (req, res) => {
        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);
          const isPost = req.method === 'POST';
          const request = new Request(new URL(req.originalUrl ?? '/', 'http://localhost'), {
            method: isPost ? 'POST' : 'GET',
            headers: Object.entries(req.headers).flatMap(([key, value]) =>
              typeof value === 'string' ? [[key, value] as [string, string]] : [],
            ),
            body: isPost ? Buffer.concat(chunks) : undefined,
          });
          const api = (await server.ssrLoadModule('/api/posts.ts')) as typeof import('../api/posts');
          const isList = !isPost && !request.url.includes('?');
          const response: Response = isPost
            ? await api.handlePost(request, store, secret)
            : isList && (await store.readList()) === null
              ? Response.json(SAMPLES)
              : await api.handleGet(request, store);
          res.statusCode = response.status;
          response.headers.forEach((value, key) => res.setHeader(key, value));
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (error) {
          server.config.logger.error(String(error));
          res.statusCode = 500;
          res.end('{"error":"local_error"}');
        }
      });
    },
  };
}
