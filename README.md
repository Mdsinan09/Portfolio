# Mohammed Sinan — Portfolio

[Visit Mohammed Sinan’s portfolio (mdsinan09)](https://mdsinan09.dpdns.org/)
Single-page React 18 site built with TypeScript, Vite and Tailwind CSS.

Run `npm ci` and `npm run dev` for development. Run `npm run build` for type checking and production assets, then `npm run preview` to review the build. There are no dedicated lint or test scripts.

## Updating the site

- Edit projects, technologies, education, certifications and social links in `src/data/portfolioData.ts`. Omit `liveUrl` when a project has no public demo.
- Match project IDs in `src/components/ProjectArt.tsx` and `src/index.css` for custom artwork. Keep the section anchors #work, #skills, #about and #contact stable.
- Update the introduction in Hero, biography in About and telephone link in Contact. Replace `public/resume.pdf` in place.
- Check the theme variables in `src/index.css` in both light and dark mode. The initial script in `index.html` applies the saved preference before React loads.
- Keep the metadata and structured profile in `index.html` consistent with the 1200 × 630 social image at `public/og-image.jpg`.

Use a branch preview to check the mobile menu, keyboard navigation, project disclosures, external links, résumé download and clipboard feedback before merging.

The production build uses `scripts/prerender.mjs` to render the React page into `dist/index.html` for crawlers and visitors without JavaScript. Keep browser-only APIs in event handlers or effects so the initial render also works in Node.
