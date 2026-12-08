# How this project is built

Plain TypeScript and hand-written CSS, built with Vite. No UI framework, no
component library, no CSS framework: keep it that way unless asked. That is
what keeps every part of the look and behaviour open to change.

- Screens: one file per screen in `src/views/`, returning an element built with
  `h()` from `src/dom.ts`. Add a screen by adding a route in `src/router.ts`
  and a case in `view()` in `src/main.ts`.
- Text goes in through `h()` / `textContent`, never `innerHTML`, so user input
  can't inject markup.
- Styling: all in `src/style.css`; colours and sizes are CSS variables in `:root`
  (with a dark-mode block). Change the variables before adding new colours.
- Routes are `#/hash` addresses so the site works as static files on GitHub Pages.
- Logic that can be tested without a browser (calculations, parsing, data
  changes) goes in its own module with a test in `tests/`. Run `npm test` and
  `npm run build` before saying a change is done.
- Deploy: pushing to `main` runs `.github/workflows/deploy.yml`, which tests,
  builds and publishes to GitHub Pages. A failing test stops the deploy.
- Offline: `src/sw.js` is filled in by `vite.config.ts` at build time; it only
  runs on the built site, not under `npm run dev`.
- Commit messages: one plain-English sentence on what changed for the user.
