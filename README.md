# Zelivon Labs Website

Official website and engineering journal for **Zelivon Labs** (`https://zelivon-labs.pages.dev`), the parent organization (`github.com/zelivon-labs`) of Swasth AI, TeamSpace, and Tiny Brain.

- React 18 + Vite 6, light mode only, read-only public site (no login, no forms, no client-side secrets)
- Cloudflare Pages static hosting with one Pages Function: `functions/api/health.js`
- All site copy and division data live in `src/content/` (see [CONTENT_EDITING.md](CONTENT_EDITING.md))

## Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Studio hero with live app status pill, 3 product division cards, and studio directory links |
| `/company` | Company story, division overview, and "How We Build" engineering standards |
| `/founder` | Founder bio, college background, portrait, principles, and Gmail/GitHub contact links |
| `/projects/:id` | Technical deep-dive for each division: architecture flow, verified metrics, security rules, and links |
| `/journal`, `/journal/:slug` | Engineering Journal with category filters and full Markdown write-ups |
| `/api/health` | Edge probe of every `links.live` URL in `src/content/projects.js` returning HTTP status, state, and latency |

## Local development

```bash
npm install
npm run dev          # Vite dev server; /api/health runs through local middleware
npm run build        # Production build to dist/ (emits route .html files and dist/404.html)
npm run preview      # Preview production build locally with 200/404 route matching
npm run preview:cf   # Build, then serve dist/ + functions/ in the Cloudflare Pages runtime (Wrangler)
```

`npm run assets` regenerates the optimized logo, favicon, and Open Graph images in `public/`.

## Deploying to Cloudflare Pages (free tier)

Option A, Git integration (recommended):

1. Push changes to `https://github.com/zelivon-labs/zelivon-labs` (`main` branch).
2. In the Cloudflare dashboard open **Workers & Pages > Create > Pages > Connect to Git** and select the repository.
3. Build command: `npm run build`. Build output directory: `dist`. No environment variables are needed.

Option B, direct upload: `npx wrangler login`, then `npm run deploy`.

`wrangler.jsonc` sets `pages_build_output_dir: "dist"`. The `functions/` folder is picked up automatically.

## Routing, SEO, and security

- **Static routes + real 404s**: `vite.config.js` generates per-route `.html` entrypoints in `dist/` for `/company`, `/founder`, `/journal`, `/projects/*`, and `/journal/*`, plus `dist/404.html` (`noindex, nofollow`) so valid routes return `HTTP 200` and nonexistent routes return `HTTP 404` on Cloudflare Pages.
- **Structured metadata**: `index.html` includes `Organization`, `Person`, and `WebSite` JSON-LD plus `og:site_name`; `usePageMeta` updates page titles, descriptions, Open Graph tags, and canonical URLs on navigation.
- **Function scope**: `public/_routes.json` limits Pages Functions to `/api/*`, so static pages never consume function invocations.
- **Headers**: `public/_headers` sets a strict `Content-Security-Policy` (`'self'` only), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, HSTS, and a restrictive `Permissions-Policy`.
- **Health probe**: Targets are read strictly from `src/content/projects.js`, never from request parameters, preventing arbitrary URL fetching. Responses are cached for 30 seconds.

## Contact

- Support email: `zelivonlabs@gmail.com`
- GitHub organization: `https://github.com/zelivon-labs`
- Live website: `https://zelivon-labs.pages.dev`

Copyright 2026 Zelivon Labs. All rights reserved.
