# Muhammad Qasim, portfolio

Source for https://qasimmushtaq.netlify.app, built with React 19, Vite and Tailwind CSS 4. There are no other runtime dependencies.

## Run it

```bash
npm install
npm run dev      # development server
npm run lint
npm run build    # writes the finished site to dist/
npm run preview  # serves dist/ locally
```

`npm run build` also pre-renders each page to static HTML and writes `404.html`, `sitemap.xml` and `robots.txt` (see `scripts/prerender.js`).

## Edit the content

| To change | Edit |
|---|---|
| Profile, links, skills, experience, education | `src/data/content.js` |
| Project cards and case studies | `src/data/caseStudies.js` |
| Colours (neutrals plus accent, warm and fresh) and shared styles | `src/index.css` |

**Add a CV:** put the PDF in `public/` and set `profile.cv` in `content.js` to its path. The download buttons then appear.

**Add project artwork:** save three tall store images as `<name>-800.webp` (800 x 1320) in `public/posters/` and list them in that project's `posters`. Flat app screens for the phone frames are 560 x 1213 WebP files in `public/screens/`.

**Change the hero slider:** edit `src/data/story.js`. The Urdu font file holds only the letters used on the site, so new Urdu words need a new subset.

**Add a case study:** add an entry to `caseStudies.js`. Its page, metadata and sitemap entry are created by the build.

## Deploy

Build command `npm run build`, publish directory `dist`.
