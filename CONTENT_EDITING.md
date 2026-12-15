# Editing Site Content

All content lives in `src/content/`. You never need to touch layout components.

1. **About Me & Principles**: edit `src/content/founder.js` (`name`, `role`, `headline`, `foundedDate`, `education`, `narrative` paragraphs, `principles`, `focus` chips).
2. **Company Narrative & Contact**: edit `src/content/studio.js` (`description`, `companyStory`, `pillars`, `contact` email/GitHub/optional LinkedIn).
3. **Add a blog post**: add an object to `posts` in `src/content/journal.js` with a unique `slug`, `date` (YYYY-MM-DD), `category`, `summary` and Markdown `body`. It appears on `/journal` and at `/journal/<slug>`.
4. **Add a project**: copy an object in `src/content/projects.js`, give it a new `id`, place its logo in `public/projects/`, and set `links.live` / `links.apk` to a URL or `null`. It renders in the Projects dropdown, cards, `/projects/<id>`, and `/api/health`.
5. **Deploy**: run `npm run build` to verify, then commit and push to `main`.
