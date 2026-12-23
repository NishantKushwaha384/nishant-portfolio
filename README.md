# Nishant — The Digital Identity
`npm install && npm run dev` · `npm run build` · push to `main` to deploy (Settings → Pages → Source: GitHub Actions).

All content lives in `src/data/`. Anything in [square brackets] is a placeholder.
- **Portrait:** replace `public/portrait.svg` or change `portrait` in `src/data/profile.ts`.
- **Social links / email / CV:** `src/data/profile.ts`.
- **New project / milestone / essay / document:** add one object to the array in `projects.ts`, `timeline.ts`, `articles.ts` or `archive.ts`.
- **Social preview:** add a 1200×630 `public/og.png`. Update the domain in `index.html`, `robots.txt`, `sitemap.xml`.
