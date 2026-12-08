# Web starter

A starting point for a web app with full creative control: plain TypeScript and
CSS (no framework), tests, offline support, installable on a phone, and
published to GitHub Pages automatically on every push.

## Start a new project from it

1. On GitHub, open this repo and click **Use this template → Create a new
   repository**. Make it **public** (free GitHub Pages needs that).
2. In the new repo: **Settings → Pages → Source: "GitHub Actions"**. Once only.
3. Clone it, open the folder in VS Code, and run `npm install`.
4. Rename it in four places: `name` in `package.json` (lowercase, dashes:
   it also names the offline cache), `<title>` in `index.html`, `name` and
   `short_name` in `public/manifest.webmanifest`, and `APP_NAME` in
   `src/main.ts`.
5. Push to `main`. A minute or two later it's live at
   `https://<your-username>.github.io/<repo-name>/`.

Without the template button: copy the folder, delete `.git`, run `git init`,
and push it to a new repo.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Live preview at http://localhost:5173 that updates as you edit |
| `npm test` | Runs the tests in `tests/` |
| `npm run build` | Type-checks and builds the site into `dist/` |
| `npm run preview` | Serves the built site, to try offline mode |

## What's where

| Path | What it is |
| --- | --- |
| `src/main.ts` | Starts the app, picks the screen for the address, sets up offline mode |
| `src/router.ts` | The list of screens and their `#/` addresses |
| `src/views/` | One file per screen |
| `src/dom.ts` | `h()` for building elements, `toast()` for short messages |
| `src/style.css` | All styling; colours are variables at the top |
| `src/sw.js` | Offline support, filled in at build time by `vite.config.ts` |
| `public/` | Files copied as is: app manifest, icons |
| `tests/` | Vitest tests |
| `.github/workflows/deploy.yml` | Test, build and publish on every push to `main` |
| `CLAUDE.md` | How the project is built, read by Claude Code at the start of each session |

## Later

- **Icons:** replace `public/icons/favicon.svg`. For a proper iPhone
  home-screen icon add a 180×180 `apple-touch-icon.png` and link it in
  `index.html`.
- **App Store:** the same code can be wrapped with Capacitor
  (`@capacitor/core`, `@capacitor/ios`) when you want a native app.
