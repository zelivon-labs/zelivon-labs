# Editing Site Content

All content lives in `src/content/`. You never need to touch layout components.

1. **About Me**: edit `src/content/founder.js` (name, role, education, `narrative` paragraphs, `focus` chips).
2. **Add a blog post**: add an object to `posts` in `src/content/journal.js` with a unique `slug`, `date` (YYYY-MM-DD), `category`, `summary` and Markdown `body`. It appears on `/journal` and at `/journal/<slug>`.
3. **Add a project**: copy an object in `src/content/projects.js`, give it a new `id`, and set `links.live` / `links.apk` to a URL or `null`. It renders in the grid, at `/projects/<id>`, in `/api/health` and in `/control`.
4. **Update Future Ideas**: edit `src/content/ideas.js`. Every item needs a `stage` of `Exploring`, `Planned` or `In Research`.
5. **Contact & brand**: edit `src/content/studio.js` (set `linkedinUrl` to show LinkedIn), run `npm run build` to check, then push to deploy.
