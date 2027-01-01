# Technical & Operational Handoff Report
**Project:** Cybersecurity and Cryptography Community — Bannari Amman Institute of Technology (BIT Sathyamangalam)  
**Target Repository:** `https://github.com/ThePrimus-SP448/cybersecurity-community-bit`  
**Milestones:** Temporary image swap **January 5, 2027** · Primary launch **January 8, 2027** · Fallback **January 9, 2027**  
**Report Basis:** Direct inspection of the generated repository files (no app source files were modified while preparing this report).

---

## 1. Executive Summary & Current Status

### What Was Actually Generated
- **Framework & Bundler:** **React 19 (`^19.0.1`) + Vite (`^8.3.0`) + TypeScript (`^7.0.2`) + Tailwind CSS v4 (`^4.3.3` via `@tailwindcss/vite`)**.
- **Important architectural note:** Although the original brief requested **Next.js (App Router)**, this workspace template is a **client-side single-page application (SPA) built with Vite**. There is **no** Next.js App Router, **no** SSR/SSG framework, **no** file-based routing, and **no** backend API routes in this build.
- **Routing:** Single page with hash-anchor navigation (`#top`, `#about`, `#cipher`, `#activities`, `#highlights`, `#follow`).
- **Build & Typecheck Status (Verified):**
  - `npm run build` (`vite build`): **Passed** (`dist/` generated with `index.html`, `assets/`, and `images/`).
  - `npm run lint` (`tsc --noEmit`): **Passed** with zero errors (note: `strict` mode is not currently enabled in `tsconfig.json`, and ESLint is not configured).
- **Development & Preview URLs:**
  - Dev server runs on port `3000` (`vite --port=3000 --host=0.0.0.0`).
  - Static production output lives in `dist/`.

### Complete vs. Unverified / Placeholder / Incomplete

| Area | Status | Notes |
| --- | --- | --- |
| Page structure & responsive layout | **Implemented** | All 8 sections built in modular React components (`src/components/`). |
| Interactive features (hex shield, Caesar cipher, scroll rail, animations, counters) | **Implemented** | Logic and `prefers-reduced-motion` handling written and compiled cleanly. |
| Visual sync with `www.bitsathy.ac.in` tokens | **Implemented** | `Inter` + `IBM Plex Mono`, teal accent `rgb(0, 112, 122)`, ink `rgb(14, 34, 38)`, `1440px` max width, scoped `.ccc-*` classes. |
| Extracted logos (`bit-logo.png`, `bit-cyberspace-logo.png`) | **Complete** | Extracted from baseline HTML base64 into `public/images/`. |
| Weekly Quiz 1 stats | **Populated** | `85%` average accuracy, `11` players on day 1, `23 and 24 December 2026`. |
| Core contacts | **Populated** | Instagram (`cybersecurity_community_bit`) and email (`cybercrypt@bitsathy.ac.in`). |
| 4 campus/shield photos | **Placeholder (temporary)** | Wired to `public/images/`; must be swapped/confirmed on **January 5, 2027**. |
| 3 Achievement text slots | **Placeholder (empty)** | Currently `[ACHIEVEMENT TITLE]` / `[WHO, WHICH EVENT, RESULT, DATE]` — no invented awards. |
| `recentPosts` (Instagram updates) | **Mocked / Static Placeholder** | 3 entries saying `[APPROVED POST TITLE]` / `[DATE]`. **No live Instagram fetching.** |
| Individual Reel links | **Incomplete** | All 3 Reel cards (`Linux Basics`, `Open Ports`, `Fake Links`) currently point to the profile root URL, not individual Reel URLs. |
| Secondary social link | **Placeholder** | `[LINKEDIN OR YOUTUBE LINK]` rendered as a non-clickable dashed `<span>`. |
| Visual/device QA across 320px–1440px+ | **Unverified** | Compiled cleanly, but not yet tested in a real browser matrix (mobile/tablet/desktop/touch). |
| Accessibility runtime audit (NVDA/VoiceOver/axe/contrast) | **Unverified** | Code uses semantic HTML, focus rings, and ARIA labels, but has not been audited at runtime. |
| GitHub push & live Vercel deployment | **Unverified / Not Done** | `vercel.json` is ready, but repo push, Vercel header verification, and live `iframe` embedding inside `www.bitsathy.ac.in` have not been executed yet. |

---

## 2. Architecture & How It Works

### File & Folder Tree

```text
/
├── index.html                        # HTML entry point, metadata/OG tags, Google Fonts (Inter + IBM Plex Mono)
├── metadata.json                     # AI Studio app metadata (name, description, empty capabilities)
├── package.json                      # Dependencies & scripts (dev, build, preview, clean, lint)
├── tsconfig.json                     # TypeScript config (ES2022, bundler resolution, noEmit)
├── vite.config.ts                    # Vite + React + Tailwind v4 plugin config (+ asset copy plugin)
├── vercel.json                       # Vercel HTTP security headers & bitsathy.ac.in frame-ancestors CSP
├── README.md                         # Operational docs (image swap, data editing, Vercel deploy, iframe embed)
├── .env.example                      # Leftover starter template vars (GEMINI_API_KEY, APP_URL — UNUSED)
├── public/
│   └── images/
│       ├── bit-logo.png              # 31.8 KB — BIT institutional logo (extracted from baseline HTML)
│       ├── bit-cyberspace-logo.png   # 155.4 KB — BIT Cyberspace logo (extracted from baseline HTML)
│       ├── weekly-quiz-1.jpeg        # 129.9 KB — Temporary image slot 1 (from community_lab.jpeg)
│       ├── event-photo.jpeg          # 209.5 KB — Temporary image slot 2 (from AS_block.jpeg)
│       ├── team-photo.jpeg           # 194.8 KB — Temporary image slot 3 (from sf_block.jpeg)
│       └── shield-photo.jpeg         # 125.1 KB — Temporary image slot 4 (from shield.jpeg)
└── src/
    ├── main.tsx                      # React 19 root mount (imports App.tsx and index.css)
    ├── App.tsx                       # Composes Header, skip-link, <main> sections, and FollowFooterSection inside .ccc-root
    ├── index.css                     # Tailwind v4 @import, @theme tokens, scoped .ccc-* styles, @keyframes, reduced-motion
    ├── types/
    │   └── community.ts              # Strict TypeScript interfaces for CommunityData and all section records
    ├── data/
    │   └── community.ts              # Single source of truth for ALL editable copy, stats, images, posts, and links
    ├── lib/
    │   └── safeUrl.ts                # URL/path allowlist validators (sanitizeImageSrc, sanitizeExternalUrl)
    ├── hooks/
    │   └── useMotion.ts              # usePrefersReducedMotion, useInViewOnce, useCountUp, useHexDecodeText
    └── components/
        ├── SafeImage.tsx             # Validated <img> wrapper with referrerPolicy="no-referrer" and fallback UI
        ├── Header.tsx                # BIT logo, anchor nav (>=44px touch targets), BIT Cyberspace logo
        ├── HeroSection.tsx           # Title, hex-decode tagline, CTAs, circuit SVG, interactive hex shield, parallax
        ├── AboutSection.tsx          # About copy + Learn / Build / Secure objectives
        ├── CaesarCipherSection.tsx   # Interactive rotating SVG cipher wheel + key slider + brute-force "Crack it"
        ├── ActivitiesSection.tsx     # Scroll-progress gold rail + 5 structured activity/deliverable/outcome rows
        ├── HighlightsSection.tsx     # Weekly Quiz 1 animated arc & player silhouettes, 3 achievement slots, 4 photos
        ├── ReelsSection.tsx          # 3 animated SVG explainer cards (Linux Basics, Open Ports, Fake Links)
        ├── CuratedPostsSection.tsx   # 3 static curated Instagram update slots (placeholder data)
        └── FollowFooterSection.tsx   # Social links (Instagram, email, editable placeholder) + footer tagline
```

### How Interactive Features Work

1. **Interactive Hex-Decode Shield Ring (`HeroSection.tsx`)**
   - A circular `<svg>` (`viewBox="-300 -300 600 600"`) renders rotating outer hex text (`4C 45 41 52 4E 20 42 55 49 4C 44 20 53 45 43 55 52 45 20` × 3, which decodes to `LEARN BUILD SECURE` × 3), counter-rotating ellipses, a gold sweeping ring, and the shield/padlock.
   - An invisible accessible `<button aria-pressed={plain}>` sits over the shield area (`left-[21%] top-[21%] h-[58%] w-[58%]`). Pressing or activating it toggles `plain` state, cross-fading between hex (`#C3CDF5`) and decoded plain text (`#D9BC62`), and updating the hint suffix between `(Encoded)` and `(Decoded)`.
   - **Tagline hex-decode entrance:** `useHexDecodeText` reveals `"Learn, build, secure"` over `1900ms` (45ms ticks) with random hex flicker on the leading 5 characters. When `prefers-reduced-motion: reduce` is active, it renders the final text immediately.
   - **Desktop pointer parallax:** On non-touch pointers, a `requestAnimationFrame` loop smoothly lerps (`0.08` factor) 4 SVG `<g>` layers at depths `6px`, `12px`, `20px`, and `30px`. Disabled for touch pointers and `prefers-reduced-motion`.

2. **Interactive Caesar Cipher Wheel & "Crack it" (`CaesarCipherSection.tsx`)**
   - Input (`#ccc-cipher-msg`) automatically uppercases and strips anything outside `A–Z` and spaces, capped at `cipher.maxLength` (`22`).
   - Slider (`#ccc-cipher-key`) sets `shiftKey` from `1` to `25`.
   - Cipher shift formula: `((charCode - 65 + shift + 26) % 26) + 65`.
   - Inner wheel SVG rotates by `-displayedKey * (360 / 26)` degrees with a CSS spring transition (`340ms cubic-bezier(0.28, 1.32, 0.5, 1)`).
   - **"Crack it" brute-force animation:** Clicking starts a `240ms` `setInterval` testing keys `1, 2, 3...` and decrypting `secret` by `-guess` until `currentGuess >= shiftKey`, then announces `"Cracked in N tries. With only 25 keys, this cipher keeps no secrets."` inside an `aria-live="polite"` paragraph. Under `prefers-reduced-motion`, it jumps straight to the answer with no interval.
   - *Good to know if seniors ask:* The demo loop stops automatically when `currentGuess === shiftKey` because the client-side component holds `shiftKey` to simulate brute-forcing for educational demonstration.

3. **Scroll-Progress Gold Rail (`ActivitiesSection.tsx`)**
   - A vertical `3px` gold bar (`#B5993F`, `origin-top`) sits behind the circular navy icon badges.
   - A passive `scroll` listener + `resize` listener computes `progress = clamp(0, 1, (innerHeight * 0.72 - rect.top) / rect.height)` and applies `transform: scaleY(progress)`. Under `prefers-reduced-motion`, the rail stays fixed at `scaleY(1)`.

4. **Scroll Reveals & Animated Counters (`useMotion.ts` + `HighlightsSection.tsx`)**
   - `useInViewOnce` wraps `IntersectionObserver` (`rootMargin: '0px 0px -10% 0px'`, or `-8%` in Activities/Reels) and unobserves after the first reveal. If `IntersectionObserver` is missing or reduced motion is enabled, content is visible immediately.
   - `useCountUp` runs a `45ms` interval with cubic ease-out (`1 - (1 - p)^3`) to animate `85%` (updating the SVG radial ring `strokeDashoffset`) and `11` (paired with 11 staggered popping person silhouettes).

5. **Explainer Reels Grid (`ReelsSection.tsx`)**
   - Pure CSS + inline SVG animations (no video files or JS loops):
     - **Linux Basics:** Drawn tree branches, gold moving pulse, popping folder badges (`/`, `home`, `etc`, `bin`, `var`, `usr`, `tmp`, `dev`), typewriter command `$ 7 folders, 8 commands`.
     - **Open Ports:** Sequential blue door highlights (`22`, `53`, `80`, `443`, `3306`) with a sweeping teal scanner line.
     - **Fake Links:** URL bar highlighting `free-gift.example` (using `.example` reserved domain — safe, non-phishing), bracket draw, `"the real owner"` callout, and sweeping beam.

6. **`prefers-reduced-motion` Support**
   - Enforced in **both** CSS (`src/index.css` clamps animation/transition durations to `0.01ms` and disables smooth scroll) **and** JavaScript (`usePrefersReducedMotion` disables parallax, hex flicker, count-up, brute-force timer, and scroll-rail binding).

### Responsive Behavior (320px to 1440px+)
- **Container & Overflow:** Sections are constrained to `max-w-[1440px] mx-auto` with fluid side padding (`px-5 sm:px-8 lg:px-12`). Root wrapper uses `overflow-x: clip`.
- **Typography:** Fluid `clamp()` scales headings (e.g., Hero `h1`: `clamp(2.25rem, 4.9vw, 4.25rem)`, section `h2`: `clamp(1.75rem, 3.2vw, 2.55rem)`).
- **Header:** On narrow mobile screens (`<640px`), both logos stay on row 1 and the `<nav>` drops cleanly to row 2 (`order-3 w-full`). At `sm:` and above, the nav centers between both logos. All nav links have `min-h-[44px]`.
- **Grids & Flex Wrapping:**
  - Hero & Cipher: `flex-wrap` with `basis` sizing (`lg:flex-nowrap` on desktop). Decorative circuit SVG hides below `md:` (`hidden md:block`) so lines never clip or spill horizontally on phones.
  - Activities: 2-column stacked layout on mobile (`48px minmax(0,1fr)`), transitioning to 4 columns on `lg:` (`64px minmax(0,1.25fr) minmax(0,1fr) minmax(0,1fr)`).
  - Highlights: Single column stacked on mobile/tablet, 12-column split (`lg:col-span-5` / `lg:col-span-7`) on desktop. Shield photo sits inside an `object-contain` card so the trophy is never cropped.
  - Reels: Auto-fit CSS grid `repeat(auto-fit, minmax(min(100%, 270px), 1fr))` — scales cleanly from 1 column at 320px, to 2 columns on tablet, to 3 columns on desktop.
  - Curated Posts: 1 column stacked on mobile, 3 columns with vertical dividers on `md:`.

---

## 3. Admin & Content Configuration Guide (No Code Rewrites)

All editable copy, metrics, images, links, and placeholders live in **one file**:
- **`src/data/community.ts`** (typed strictly by **`src/types/community.ts`**).

You should **not** need to edit any component JSX for routine updates.

| Content to Change | Key Path in `src/data/community.ts` | Notes |
| --- | --- | --- |
| Site name, repo URL, dates | `meta` | Internal reference metadata. |
| Header logos | `logos.bit`, `logos.cyberspace` | Keep `/images/...` path or `https://` URL. |
| Nav links | `nav` | Anchor links must match section `id`s. |
| Hero title, tagline, subtitle, CTAs, hex ring | `hero` | If changing `ringPlainText`, update `ringHexText` to match its ASCII hex. |
| About copy & Learn/Build/Secure | `about` | Add/edit items inside `about.objectives`. |
| Caesar default message/key & copy | `cipher` | `defaultMessage` should use uppercase `A–Z` and spaces, max `maxLength` (`22`). |
| Activities, deliverables & outcomes | `activities.items` | Allowed `icon` keys: `'quiz'`, `'session'`, `'workshop'`, `'ctf'`, `'reels'`. |
| Weekly Quiz 1 stats | `highlights.featuredQuiz` | Update `title`, `dateRange`, `accuracyPercent`, `dayOnePlayers`, labels. |
| 3 Achievement slots (shields/certs) | `highlights.achievements` | Replace `[ACHIEVEMENT TITLE]` and `[WHO, WHICH EVENT, RESULT, DATE]`; set `status: 'final'`. |
| 4 Photo slots | `highlights.photos.{weeklyQuiz,event,team,extra}` | Update `alt`, `caption`, `replaceNote`, and `status: 'final'`. |
| Explainer Reel cards | `reels.items` | Replace profile URL in `href` with each real Instagram Reel permalink when ready. |
| Curated Instagram posts | `recentPosts.items` | Replace placeholders with BIT CONNECT-approved post details and permalinks. |
| Social links & email | `follow.links` | For LinkedIn/YouTube, replace `[LINKEDIN OR YOUTUBE LINK]` with `label`, `href: 'https://...'`, and `isPlaceholder: false`. |
| Footer tagline | `footer.tagline` | Currently `"Challenge, learn, grow together"`. |

### Replacing the 4 Temporary Images (Scheduled: January 5, 2027)

1. Prepare the 4 approved images (strip unnecessary EXIF/GPS metadata before committing):

| Slot Key | Exact Filename in `public/images/` | Recommended Aspect / Max Width | Current File Size | Fit Mode in UI |
| --- | --- | --- | --- | --- |
| `weeklyQuiz` | `weekly-quiz-1.jpeg` | `3:2` landscape (e.g., `1200×800 px`) | `129.9 KB` | `object-cover` (cropped to `3:2`) |
| `event` | `event-photo.jpeg` | `4:3` landscape (e.g., `1000×750 px`) | `209.5 KB` | `object-cover` (cropped to `4:3`) |
| `team` | `team-photo.jpeg` | `4:3` landscape (e.g., `1000×750 px`) | `194.8 KB` | `object-cover` (cropped to `4:3`) |
| `extra` | `shield-photo.jpeg` | Any (`3:4` portrait or `4:3` landscape; `~1000 px` long edge) | `125.1 KB` | `object-contain` (uncropped inside dark frame) |

2. **Compression target:** Aim for **<= 150–250 KB** per photo (JPEG quality 78–82% or WebP if you update the filename in `community.ts`). Keep **no spaces or uppercase quirks** in filenames; keep files directly under `public/images/`.
3. **Overwrite** the files in `public/images/` using the exact same filenames above. (Using a different extension like `.webp` requires updating `src` in `src/data/community.ts`.)
4. **Update metadata** in `src/data/community.ts`:
   - Set accurate `alt` text describing who/what is shown.
   - Replace the `"temporary ... photo"` `caption`.
   - Change `status: 'placeholder'` to `status: 'final'`.
   - Update `replaceNote` (note: `photos.extra.replaceNote` is **currently rendered visibly** under the shield photo caption — make sure to change it to a real caption or blank it once swapped).
5. **Note on `shield-photo.jpeg`:** Visually, the temporary image shows a real physical *"Capture The Flag 2026 Winner 1st Prize — Cyber Club"* shield. **Verify with seniors/faculty** whether that award belongs to this community and should be credited in an achievement slot, or replaced with a different photo on January 5.
6. **Path safety rule:** `src/lib/safeUrl.ts` (`sanitizeImageSrc`) only permits local paths starting with `/images/` (without `..`) or explicit `https://` URLs. Relative paths like `./photo.jpg` or `http://` URLs will intentionally be blocked and show the fallback tile.

### How to Hide or Unhide Posts / Items Cleanly
- **Current state:** There is **no** boolean `hidden` or `visible` flag in `src/types/community.ts` yet (`status: 'final' | 'placeholder'` is metadata only and does **not** filter items out of the UI).
- **Today (no code changes):** To hide a post, achievement slot, or social link, comment out or remove that object from its array in `src/data/community.ts` (and verify the section still reads naturally; removing all 3 `recentPosts.items` would currently leave an empty grid heading unless the section is hidden or at least one item remains).
- **Recommended quick upgrade:** Add `visible?: boolean` to `CuratedPost`, `AchievementSlot`, and `SocialLink` and filter with `.filter((item) => item.visible !== false)`, plus hide `CuratedPostsSection` automatically if zero visible posts exist.

---

## 4. How to Access, Run, Build & Deploy

### Local Commands

```bash
# 1. Clone the repository (once pushed)
git clone https://github.com/ThePrimus-SP448/cybersecurity-community-bit.git
cd cybersecurity-community-bit

# 2. Install dependencies
npm install

# 3. Start local development server (serves on http://localhost:3000)
npm run dev

# 4. Type-check (TypeScript compiler check; no ESLint configured yet)
npm run lint

# 5. Build static production bundle into dist/
npm run build

# 6. Preview the production bundle locally
npm run preview
```

### Deploying to Vercel & Inspecting Deployments
1. Push the project to `https://github.com/ThePrimus-SP448/cybersecurity-community-bit`.
2. In Vercel: **Add New → Project → Import** the GitHub repository.
3. Confirm settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables:** **None required.**
4. After deployment, inspect:
   - **Vercel Dashboard → Deployments → Logs** (confirm zero build errors).
   - **Response Headers check** via browser DevTools (`Network` tab → document request → `Response Headers`) or `curl -I https://<your-vercel-domain>`: confirm `Content-Security-Policy` includes `frame-ancestors 'self' https://www.bitsathy.ac.in https://*.bitsathy.ac.in`, plus `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`. *(Note: `vercel.json` headers do NOT run on `vite preview` — they only apply once hosted on Vercel.)*

### Environment Variables & Secrets Confirmation
- **Runtime env vars used by app code:** **Zero.** A grep across `src/`, `index.html`, and `vercel.json` confirmed zero references to `process.env`, `import.meta.env`, `fetch(`, `axios`, `localStorage`, or `sessionStorage`.
- **`.env.example` caveat:** `.env.example` still contains two leftover AI Studio template placeholders (`GEMINI_API_KEY` and `APP_URL`). Neither is used anywhere in the application; do **not** populate them or add any real key to Vercel. Clean up `.env.example` before handover so auditors are not confused.
- **Client-side secrets exposure:** **None.** Zero API keys, tokens, or credentials exist in the bundle.

---

## 5. Instagram "Recent Posts" Fetching — Safe Integration Plan

### How `recentPosts` Currently Works
- `CuratedPostsSection.tsx` reads strictly from the static array `communityData.recentPosts.items` in `src/data/community.ts`.
- All 3 entries are currently **static placeholders** (`[APPROVED POST TITLE]`, `[DATE]`, linking to the main Instagram profile).
- **There is NO client-side scraping, NO Instagram API call, NO third-party widget embed, and NO access token.**

### Why Not Client-Side Fetching or Scraping
- Any token placed in Vite client code (`VITE_*`) is visible to every visitor in DevTools.
- Unofficial Instagram scraping breaks frequently, violates Meta's terms, risks account restrictions, and introduces untrusted DOM/XSS risk.

### Recommended Safe Architecture (Server-Side Scheduled CI/Cron — Zero Secrets in Browser)
Because this site is a **static Vite SPA**, the cleanest and lowest-risk upgrade is a **scheduled GitHub Actions job** (once or twice daily) that keeps the deployed site 100% static with zero runtime backend:

1. **Meta App & Account Setup:**
   - Ensure `@cybersecurity_community_bit` is an **Instagram Professional (Creator/Business)** account linked to a Meta App.
   - Store the long-lived Instagram Graph API token and IG User ID **only in GitHub Actions Secrets** (or Vercel server-side env vars if using a Vercel Serverless Function / Next.js Route Handler).
2. **Scheduled Fetch Script (e.g., `scripts/sync-instagram.mjs`):**
   - Calls `https://graph.instagram.com/me/media` (or Graph API endpoint `/{ig-user-id}/media`) with fields `id,caption,media_type,media_url,thumbnail_url,permalink,timestamp`.
   - **Never** writes raw API payloads directly to the site.
   - Validates every `permalink` (`https://www.instagram.com/...`) and `media_url` (`https://...`), truncates captions safely, and **never** renders HTML.
3. **Moderation / Allowlist Gate (Honoring BIT CONNECT's Grid Rule):**
   - Maintain a small version-controlled allowlist file (e.g., `src/data/instagram-allowlist.json`) listing **only approved Instagram post IDs or permalinks** (and optional custom display titles/categories), plus a separate `denylist` if needed.
   - The sync script **intersects** fetched posts with the allowlist — any new, low-quality, off-brand, or hidden post is **ignored by default** and never auto-publishes.
   - Optional workflow: the Action opens a **Pull Request** updating `src/data/recentPosts.generated.json` so a student lead or faculty in-charge approves the diff in GitHub before Vercel deploys.
   - Alternatively, keep **manual curation** in `src/data/community.ts` for launch — it is 100% compliant with BIT CONNECT's grid rule, zero maintenance, and cannot break due to expired Meta tokens.
4. **Fallback Behavior if Token Expires or API Fails:**
   - Instagram long-lived tokens expire (typically ~60 days unless refreshed).
   - If the scheduled fetch returns HTTP `401`/`403`/`429`/timeout, the script **exits non-zero cleanly without overwriting** the last-known-good `recentPosts.generated.json` file.
   - Add a quiet CI alert (GitHub Action failure notification to the maintainer email).
   - On the site itself, visitors continue seeing the last approved posts plus the always-working `Open Instagram profile` button — zero blank screens or error banners.

*(Note: If later migrated into `www.bitsathy.ac.in`'s Next.js app, the exact same fetch + allowlist filter can run inside a server-only Route Handler / ISR function with `revalidate` and cached fallback.)*

---

## 6. College Web Team Integration & Security Handover (`bitsathy.ac.in`)

### Recommended Embed Method Comparison

| Method | Recommendation | Why |
| --- | --- | --- |
| **Sandboxed `iframe` (Vercel-hosted)** | **Recommended for Jan 8 launch** | Zero risk to `www.bitsathy.ac.in` build, routing, CSS, or dependencies; independent fast updates by the community team; CSP `frame-ancestors` already locks embedding to `bitsathy.ac.in`. |
| **Isolated Next.js route (`/communities/cybersecurity`)** | **Good long-term option** | Better native SEO and seamless URL/scroll height, but requires adding `'use client'` to 6 components, adapting `public/images/` paths, and syncing with BIT's web team release cycle. |
| **Direct component import inside existing page** | **Not recommended yet** | Risk of Tailwind version conflicts if BIT uses Tailwind v3 while this uses Tailwind v4 (`@import "tailwindcss";`). |

**Recommended `iframe` snippet for `www.bitsathy.ac.in`:**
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
*(Note: Because `iframe` height cannot automatically resize cross-origin without `postMessage`, the BIT web team should test a generous height or add a minimal origin-checked height-sync snippet if seamless page scrolling is desired.)*

### Style & Token Isolation Notes
- **Synced college tokens:**
  - Fonts: `Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` + `IBM Plex Mono`.
  - Teal accent: `rgb(0, 112, 122)`.
  - Primary dark slate ink: `rgb(14, 34, 38)`.
  - Light color-scheme baseline (`color-scheme: light`), `max-w-[1440px]`.
- **Community identity palette:** Navy/gold preserved for hero, cipher, activities rail, highlights, and footer (`#0E1746`, `#16246B`, `#26389A`, `#D9BC62`, `#B5993F`, `#F0DA94`, `#AEBBEE`).
- **Zero collisions with `bitsathy.ac.in`:**
  - All custom classes and keyframes are prefixed with `ccc-`.
  - Does **not** clone BIT's navbar, topbar, footer, or `bit-a11y` globals.
  - Zero references to `/_next/` or `/img/` paths.
  - **Caveat for component-port mode:** `src/index.css` sets baseline `html, body` styles (`margin: 0`, `background-color`, `color`, `font-family`). Remove those rules if porting directly into `bitsathy.ac.in` instead of using an `iframe`.

### Security Verification Checklist (Verified Against Source)

- [x] **No public upload, write, auth, admin, or database endpoints** — purely static client-side site.
- [x] **No `dangerouslySetInnerHTML`, `innerHTML`, `eval()`, or `new Function()`** — verified via grep across `src/` and `index.html`.
- [x] **No client-side API calls or secret keys** — zero `fetch()`, `axios`, `process.env`, or `import.meta.env` usage.
- [x] **Safe external links** — all `target="_blank"` anchors use `rel="noopener noreferrer"` (`HeroSection.tsx`, `ReelsSection.tsx`, `CuratedPostsSection.tsx`, `FollowFooterSection.tsx`).
- [x] **Validated URLs & media sources** — `src/lib/safeUrl.ts` restricts images to `/images/` (rejecting `..` traversal) or `https://`, and links to `#`, `https://`, or `mailto:`. `SafeImage.tsx` adds `referrerPolicy="no-referrer"`.
- [x] **Clickjacking protection** — `vercel.json` sets `Content-Security-Policy: ... frame-ancestors 'self' https://www.bitsathy.ac.in https://*.bitsathy.ac.in;`.
- [x] **No inline scripts or `eval` in CSP** — `script-src 'self'`, `base-uri 'self'`, `form-action 'self'`.
- [x] **Hardened response headers configured** — `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`.
- [ ] **CSP note for security reviewers:** `style-src` currently allows `'unsafe-inline'` because React components use inline `style={{ ... }}` attributes (dynamic wheel rotation, `strokeDashoffset`, `scaleY`, `clamp()` font sizes, gradients). Tightening that requires refactoring inline styles to CSS custom properties/classes or using nonces (Next.js/server).
- [ ] **External CDN note:** `index.html` loads `Inter` and `IBM Plex Mono` from `fonts.googleapis.com` / `fonts.gstatic.com`. Allowed in CSP; optional hardening is self-hosting fonts in `public/fonts/`.
- [ ] **Unused template dependencies in `package.json`:** `@google/genai`, `express`, `dotenv`, `tsx`, `@types/express`, and `autoprefixer` are installed from the AI Studio starter template even though zero code imports them. Run `npm audit` and remove unused packages before final production handover.
- [ ] **Live header verification:** Not yet verified against a real deployed Vercel URL.

---

## 7. Known Issues, Technical Debt & Pre-Jan-8 Checklist

### Concrete Code / Technical Issues Spotted in Inspection
1. **Stack mismatch vs. original brief:** Built as **Vite + React SPA**, not **Next.js App Router** (works seamlessly via Vercel + `iframe`, needs minor porting if embedded as native Next.js code).
2. **Unused dependencies & template `.env.example`:** `@google/genai`, `express`, `dotenv`, `tsx`, `@types/express`, `autoprefixer` are unused in `package.json`; `GEMINI_API_KEY` and `APP_URL` are unused in `.env.example`.
3. **Minor CSS class typo (`src/components/CaesarCipherSection.tsx:235`):** Uses `overflow-wrap-anywhere` (not a standard Tailwind v4 class; `break-words` right next to it covers wrapping, so functionality works, but it should be cleaned up to `wrap-anywhere`).
4. **TypeScript strictness & linting:** `tsconfig.json` does not set `"strict": true`, and there is no ESLint configuration (`npm run lint` only runs `tsc --noEmit`).
5. **No `visible` / `hidden` toggle field yet:** Hiding an item requires editing/commenting out the entry in `src/data/community.ts`.
6. **Hard-coded visible temporary note:** `photos.extra.replaceNote` (`"Replace /public/images/shield-photo.jpeg on January 5, 2027"`) renders directly on the public page under the shield photo — **must be updated before January 8**.

### Accessibility Gaps to Polish & Verify
1. **Hex-decode shield button (`HeroSection.tsx`):**
   - No hover/focus visual cue on the shield ring indicating it is clickable before tabbing onto it.
   - Hint suffix `(Encoded)` / `(Decoded)` lacks `aria-live="polite"`, and screen readers don't hear the decoded text `"LEARN BUILD SECURE"` when toggling.
2. **Section labeling consistency:** `#about` (`AboutSection.tsx`) and `#cipher` (`CaesarCipherSection.tsx`) lack `aria-labelledby` attributes pointing to their `<h2>` IDs (unlike `#activities`, `#highlights`, `#reels`, and `#follow`).
3. **In-page anchor gap:** `ReelsSection.tsx` has no `id="reels"` attribute if anyone wants to deep-link to it.
4. **Not yet tested:** Full keyboard tab order, VoiceOver/NVDA walkthrough, 200% zoom reflow, and automated contrast checking (especially `#C9D2F5` / `#AEBBEE` / gold text over navy gradients and dashed placeholder link contrast).

### Prioritized Pre-January 8 Checklist (with January 9 Fallback)

- [ ] **Jan 2–4 (Cleanup & Code Polish):**
  - Remove unused starter dependencies (`@google/genai`, `express`, `dotenv`, `tsx`, `@types/express`, `autoprefixer`) and clear unused vars from `.env.example`.
  - Fix `overflow-wrap-anywhere` typo, add `aria-labelledby` on `#about`/`#cipher`, add `aria-live="polite"` + hover cue on the hero hex shield, and add optional `visible?: boolean` filtering to `community.ts` items.
  - Enable `"strict": true` in `tsconfig.json` and run `npm run lint && npm run build && npm audit`.
  - Push to `https://github.com/ThePrimus-SP448/cybersecurity-community-bit` and deploy to Vercel.
- [ ] **Jan 5 (Asset Swap & Content Approval):**
  - Replace the 4 temporary photos in `public/images/` (compressed, EXIF-stripped, right aspect ratios).
  - Confirm whether `shield-photo.jpeg` (CTF 2026 1st Prize shield) is an official community award or should be replaced.
  - Update `alt`, `caption`, `status: 'final'`, and remove the temporary `replaceNote` text from `src/data/community.ts`.
  - Fill in verified awards for the 3 achievement slots (or cleanly remove unused slots — do not invent awards).
  - Replace `[APPROVED POST TITLE]` / `[DATE]` in `recentPosts` with BIT CONNECT-approved Instagram posts and real Reel permalinks, and fill or remove `[LINKEDIN OR YOUTUBE LINK]`.
- [ ] **Jan 6–7 (QA & College Web Team Handover):**
  - Test live Vercel URL on real phones/tablets/desktops (320px, 375px, 768px, 1024px, 1280px, 1440px+).
  - Test `prefers-reduced-motion` on OS settings, keyboard-only navigation, and Lighthouse (Performance / Accessibility / Best Practices / SEO).
  - Verify live HTTP security headers (`curl -I`) on Vercel and test sandboxed `iframe` embedding inside `www.bitsathy.ac.in` staging.
  - Get faculty in-charge + BIT web team sign-off.
- [ ] **Jan 8 (Launch) / Jan 9 (Fallback):**
  - Publish embedded link/page on `www.bitsathy.ac.in`.
  - Smoke-test Instagram link, `mailto:cybercrypt@bitsathy.ac.in`, all 6 images loading, hex shield toggle, and Caesar cipher `"Crack it"` on the live college URL.
  - If an embed/height/CSP blocker appears on Jan 8, temporarily link directly to the live Vercel URL from `bitsathy.ac.in` while resolving it for the Jan 9 fallback.
