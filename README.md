# Muhammad Qasim — Portfolio

A React + Tailwind CSS (v4) rebuild of the portfolio, replacing the old template at
qasimmushtaq.netlify.app. Fully responsive (mobile, tablet, desktop), with a light/dark
theme toggle that respects system preference by default.

## Stack

- **React 19** + **Vite** — build tooling and dev server
- **Tailwind CSS v4** (via `@tailwindcss/vite`) — styling
- Zero other runtime dependencies

## Editing content

Everything text-based — your name, role, experience, projects, skills, education — lives in
one file: `src/data/content.js`. Edit that file and the whole site updates; you shouldn't need
to touch the components themselves for a content change.

Components live in `src/components/`, one per section (`Hero`, `About`, `Experience`,
`Projects`, `Stack`, `Education`, `Footer`, `Navbar`). Colors and fonts are defined as CSS
variables in `src/index.css` (`--bg`, `--text`, `--accent`, etc.) — change them there to
re-theme the whole site at once.

## Running locally

```bash
npm install
npm run dev
```

Opens a dev server (usually http://localhost:5173) with hot reload.

## Building for production

```bash
npm run build
```

Outputs a static site to `dist/`. Preview it locally with `npm run preview`.

## Deploying to Netlify (replacing the old site)

**Option A — drag and drop (fastest):**
1. Run `npm run build` (or use the `dist/` folder already included in this delivery).
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `dist` folder in.
3. Point your existing `qasimmushtaq.netlify.app` site at the new deploy (Netlify → Site
   settings → you can also just drag-and-drop onto your existing site's "Deploys" tab to
   replace it directly, keeping the same URL).

**Option B — connect a Git repo (recommended for future updates):**
1. Push this project to a GitHub repo.
2. In Netlify: Add new site → Import an existing project → pick the repo.
3. Build command: `npm run build`. Publish directory: `dist`.
4. Every future `git push` redeploys automatically.

## Notes

- The profile photo from the old site wasn't carried over (kept the design photo-free and
  typographic instead) — drop an image into `public/img/` and reference it from
  `src/components/Hero.jsx` if you'd like your photo back in.
- LinkedIn, email, and phone links pull from `src/data/content.js` — update them there.
