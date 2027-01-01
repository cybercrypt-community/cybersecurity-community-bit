# Cybersecurity and Cryptography Community — BIT Sathyamangalam

Official modular, responsive, and security-hardened web page for the **Cybersecurity and Cryptography Community** at **Bannari Amman Institute of Technology (BIT Sathyamangalam)**.

- **Repository:** `https://github.com/ThePrimus-SP448/cybersecurity-community-bit`
- **Launch target:** January 8, 2027
- **Temporary image swap target:** January 5, 2027

## Stack & Architecture

This workspace runs on **React 19 + Vite + TypeScript + Tailwind CSS v4** with strict data separation and scoped `.ccc-*` styles so it embeds cleanly inside `www.bitsathy.ac.in` without colliding with global styles.

> **Note for Next.js integration:** If mounting directly inside `www.bitsathy.ac.in`'s Next.js App Router instead of embedding via `iframe`, copy `src/components/`, `src/data/community.ts`, `src/hooks/useMotion.ts`, `src/lib/safeUrl.ts`, `src/types/community.ts`, and `public/images/`, and add `'use client';` at the top of interactive components (`HeroSection`, `CaesarCipherSection`, `ActivitiesSection`, `HighlightsSection`, `ReelsSection`, `SafeImage`).

```
public/
  images/
    bit-logo.png              # Extracted BIT institutional logo
    bit-cyberspace-logo.png   # Extracted BIT Cyberspace logo
    weekly-quiz-1.jpeg        # Temporary slot 1 (swap Jan 5, 2027)
    event-photo.jpeg          # Temporary slot 2 (swap Jan 5, 2027)
    team-photo.jpeg           # Temporary slot 3 (swap Jan 5, 2027)
    shield-photo.jpeg         # Temporary slot 4 (swap Jan 5, 2027)
src/
  data/community.ts           # Single source of truth for ALL editable copy & links
  types/community.ts          # Strict TypeScript interfaces for community data
  lib/safeUrl.ts              # Image path & outbound URL validation helpers
  hooks/useMotion.ts          # Reduced-motion, IntersectionObserver, count-up & hex-decode hooks
  components/                 # Modular, accessible UI sections
vercel.json                   # Security headers + bitsathy.ac.in frame-ancestors CSP
```

## Swapping the 4 Temporary Images (January 5, 2027)

No JSX edits are needed. Replace the files in `public/images/` using the **same filenames** (recommended), then update `alt`, `caption`, and `status: 'final'` in `src/data/community.ts`:

| Slot ID | File to Replace | Purpose |
| --- | --- | --- |
| `weeklyQuiz` | `public/images/weekly-quiz-1.jpeg` | Weekly Quiz 1 highlight photo (landscape 3:2 recommended) |
| `event` | `public/images/event-photo.jpeg` | Event photo (landscape 4:3 recommended) |
| `team` | `public/images/team-photo.jpeg` | Team photo (landscape 4:3 recommended) |
| `extra` | `public/images/shield-photo.jpeg` | Fallback / extra gallery slot (shield or award photo; uncropped contain frame) |

After swapping, update `status: 'placeholder'` to `status: 'final'` and revise `caption` / `replaceNote` inside `highlights.photos` in `src/data/community.ts`.

## Editing Content (`src/data/community.ts`)

All copy, links, and slots live in `src/data/community.ts`:

1. **Achievements:** Hidden while `highlights.achievements` is empty. Add verified awards as `{ id, title, details }` to show the list.
2. **Weekly update:** Sent by InstaBot. The section is hidden until there is at least one post. See **Connecting InstaBot** below.
3. **Contacts:** Edit `follow.links`, `follow.staffInCharge` and `follow.practice`. The venue is in `about.venue`.
4. **Weekly Quiz stats:** Update `highlights.featuredQuiz` (`accuracyPercent`, `dayOnePlayers`, `dateRange`).

## Local Development

```bash
npm install
npm run dev      # Starts local dev server
npm run lint     # Type-checks with TypeScript
npm run build    # Produces static production bundle in dist/
```

## Connecting InstaBot

InstaBot sends chosen Instagram posts to `/api/posts`. They appear under **Weekly update** and **Learn in a minute**.

1. In Vercel, open the project's **Storage** tab, create a **Blob** store with **Private** access, and connect it to this project.
2. Under **Settings → Environment Variables**, add `WEBSITE_SYNC_SECRET` with a random value of at least 32 characters. Generate one with `python -c "import secrets; print(secrets.token_hex(32))"`.
3. Redeploy, so the new settings take effect.
4. In the bot's `.env`, set `WEBSITE_URL` to the site's address and `WEBSITE_SYNC_SECRET` to the same value, then restart the bot.
5. In the bot, open **Settings** and choose **Update website** to check the connection.

Without these settings the site still works: Weekly update is hidden and Learn in a minute shows its built-in cards.

`npm run dev` shows sample posts until a bot sends something. Received posts are kept in `.local-posts/`; delete that folder to see the samples again.

## Deploying on Vercel

1. Push the repository to GitHub (`ThePrimus-SP448/cybersecurity-community-bit`).
2. Import the project in **Vercel** (`Framework Preset: Vite`, Build Command: `npm run build`, Output Directory: `dist`).
3. No environment variables are required, except to connect InstaBot (see above).
4. `vercel.json` automatically configures hardened HTTP headers including `frame-ancestors 'self' https://www.bitsathy.ac.in https://*.bitsathy.ac.in`.

## Embedding Safely on `www.bitsathy.ac.in`

```html
<iframe
  src="https://<your-vercel-domain>"
  title="Cybersecurity and Cryptography Community — BIT Sathyamangalam"
  style="width: 100%; min-height: 900px; border: 0;"
  loading="lazy"
  referrerpolicy="strict-origin-when-cross-origin"
  sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
></iframe>
```

## Security Posture

- Static frontend with one server endpoint, `/api/posts`. It accepts only messages signed with `WEBSITE_SYNC_SECRET`, and checks every field. No login or admin routes, and no secrets in browser code.
- Zero `dangerouslySetInnerHTML` or unescaped HTML rendering.
- All image paths validated to local `/images/` or explicit `https://` URLs via `src/lib/safeUrl.ts`.
- All external links validated to `https://` or `mailto:` and opened with `rel="noopener noreferrer"`.
