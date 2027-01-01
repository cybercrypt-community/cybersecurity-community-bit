import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';

// Local stand-in for Vercel's /api/reels. Uses the real feed when .env.local has
// IG_ACCESS_TOKEN, otherwise sample Reels. Never part of a build.
function localReelsApi(): Plugin {
  const sample = (id: number, title: string, image: string, date: string) => ({
    id: `sample-${id}`,
    title,
    permalink: 'https://www.instagram.com/cybersecurity_community_bit/',
    thumbnail: `/images/${image}`,
    publishedAt: `${date}T12:30:00.000Z`,
  });
  return {
    name: 'local-reels-api',
    apply: 'serve',
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, 'IG_');
      Object.assign(process.env, env);
      // Sample Weekly update posts until the bot can send real ones.
      server.middlewares.use('/api/updates', (_req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(
          JSON.stringify({
            updates: [
              {
                ...sample(14, 'Sample: Weekly Quiz results', 'weekly-quiz-1.jpeg', '2026-12-31'),
                summary: 'A short summary of the week goes here, taken from the post caption or typed in the bot.',
              },
              sample(13, 'Sample: Workshop recap', 'team-photo.jpeg', '2026-12-24'),
              sample(12, 'Sample: Scam alert', 'event-photo.jpeg', '2026-12-17'),
              sample(11, 'Sample: CTF announcement', 'shield-photo.jpeg', '2026-12-10'),
            ],
          }),
        );
      });
      server.middlewares.use('/api/reels', async (_req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        if (!process.env.IG_ACCESS_TOKEN) {
          res.end(
            JSON.stringify({
              reels: [
                sample(3, 'Sample: Fake links', 'weekly-quiz-1.jpeg', '2026-12-31'),
                sample(2, 'Sample: Open ports', 'event-photo.jpeg', '2026-12-24'),
                sample(1, 'Sample: Linux basics', 'team-photo.jpeg', '2026-12-17'),
              ],
            }),
          );
          return;
        }
        try {
          const api = await server.ssrLoadModule('/api/reels.ts');
          const response: Response = await api.GET();
          res.statusCode = response.status;
          res.end(await response.text());
        } catch {
          res.statusCode = 500;
          res.end('{"error":"local_error"}');
        }
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      localReelsApi(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
