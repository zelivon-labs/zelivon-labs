# Zelivon Labs Website

Official website, engineering journal and owner control view for **Zelivon Labs** (`github.com/zelivon-labs`), the parent organization of Swasth AI, TeamSpace and Tiny-Brain 2.0.

- React 18 + Vite 6, light mode only, no login, no forms, no client-side secrets
- Cloudflare Pages static hosting with one Pages Function: `functions/api/health.js`
- All copy lives in `src/content/` (see [CONTENT_EDITING.md](CONTENT_EDITING.md))

## Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Hero with live status, product divisions, The Zelivon Standard, Lab Pipeline, journal, founder and contact |
| `/projects/:id` | Technical deep-dive: architecture flow, verified specs, security guarantees, links |
| `/journal`, `/journal/:slug` | Engineering Journal |
| `/control` | Owner Control View: edge uptime and latency, GitHub telemetry, quick-launch dock, weekly Markdown summary. Not in the main navigation and served with `X-Robots-Tag: noindex`. Reads public data only. |
| `/api/health` | Edge probe of every `links.live` URL in `src/content/projects.js`. Returns HTTP status, up/down state and latency in ms. |

## Local development

```bash
npm install
npm run dev          # Vite dev server; /api/health runs through a local middleware
npm run build        # Production build to dist/
npm run preview:cf   # Build, then serve dist/ + functions/ in the real Cloudflare Pages runtime (Wrangler)
```

`npm run assets` regenerates the optimized logo, favicon and Open Graph images in `public/` from the original files one folder above the project (`../Zelivon Labs logo.png`, `../zelivon-avatar-z.png`).

## Deploying to Cloudflare Pages (free tier)

Option A, Git integration (recommended):

1. Push this repository to `https://github.com/zelivon-labs/zelivon-labs`.
2. In the Cloudflare dashboard open **Workers & Pages > Create > Pages > Connect to Git** and select the repository.
3. Build command: `npm run build`. Build output directory: `dist`. No environment variables are needed.

Option B, direct upload: `npx wrangler login`, then `npm run deploy`.

`wrangler.jsonc` sets `pages_build_output_dir: "dist"`. The `functions/` folder is picked up automatically.

## Routing and security

- **SPA fallback**: the build has no top-level `404.html`, so Cloudflare Pages serves `index.html` for unknown paths. Direct loads of `/control`, `/projects/...` and `/journal/...` work.
- **Function scope**: `public/_routes.json` limits Pages Functions to `/api/*`, so static pages never use function invocations.
- **Headers**: `public/_headers` sets a strict `Content-Security-Policy` (self only, plus `connect-src https://api.github.com` for telemetry), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, HSTS and a restrictive `Permissions-Policy`.
- **Health probe**: targets come only from `projects.js`, never from the request, so the endpoint cannot be used to fetch arbitrary URLs. Responses are cached for 30 seconds.
- **GitHub telemetry**: unauthenticated, cached in `localStorage` with ETags for 15 minutes to stay within the 60 requests/hour limit.

## Contact

zelivonlabs@gmail.com

Copyright 2026 Zelivon Labs. All rights reserved.
