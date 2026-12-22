# Mohammed Sinan — Portfolio

[Visit Mohammed Sinan’s portfolio (mdsinan09)](https://mdsinan09.dpdns.org/)
Prerendered React 18 site built with TypeScript, Vite and Tailwind CSS.

Run `npm ci` and `npm run dev` for development. Run `npm run build` for type checking and production assets, then `npm run preview` to review the build. Run `npm run lint` for strict TypeScript checks and `npm test` after building to verify headings, local paths, anchors and sitemap coverage.

## Updating the site

- Edit projects, technologies, education, certifications and social links in `src/data/portfolioData.ts`. Omit `liveUrl` when a project has no public demo.
- Match project IDs in `src/components/ProjectArt.tsx` and `src/index.css` for custom artwork. Keep the section anchors #work, #skills, #about and #contact stable.
- Update the introduction in Hero, biography in About and telephone link in Contact. Replace `public/resume.pdf` in place.
- Check the theme variables in `src/index.css` in both light and dark mode. The initial script in `index.html` applies the saved preference before React loads.
- Keep the metadata and structured profile in `index.html` consistent with the 1200 × 630 social image at `public/og-image.jpg`.

Use a branch preview to check the mobile menu, keyboard navigation, project disclosures, external links, résumé download and clipboard feedback before merging.

The production build uses `scripts/prerender.mjs` to render the React page into `dist/index.html` for crawlers and visitors without JavaScript. Keep browser-only APIs in event handlers or effects so the initial render also works in Node.

## Galleries and deployment

- The first three entries of PROJECTS appear on the homepage. Topics generate filters. Use stable IDs for links like `/projects#synclab`. The full gallery shows all six projects.
- Credentials with featured set to true appear on the homepage. Use YYYY-MM-DD for issue dates. Set kind to the appropriate category. Only add verified items. Add a public verification URL via `url` or a publication-safe image name via `image` (place NAME.webp and NAME-thumb.webp in public/credentials) to enable a dialog. Never commit personal paperwork or verification codes.
- Public GitHub activity uses a 15-minute browser cache of selected events from up to 100 public events. The separate contribution calendar uses GitHub’s public profile calendar via api/contributions.js with hourly CDN caching. Update the parser if GitHub changes its markup. No personal access token is required.
- Page paths and titles are in `src/data/pages.ts`. When adding a page update App, the sitemap, preview routing and the build checks together. Vercel serves the generated index files and 404.html.
- Check the branch deployment before merging. Keep production DNS and the canonical hostname unchanged.
