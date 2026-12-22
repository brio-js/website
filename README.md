# BrioJS website

The landing page of [BrioJS](https://github.com/brio-js/brio-js): the project story, a live WebGL2 scene, a code sample
running next to its source and the gallery of demo games. Live at <https://briojs.gregorium.com>.

English is the default language and Portuguese is complete (toggle in the header, or `?lang=pt`).

The games, their player and the playground are another website, in
[`brio-js/playground`](https://github.com/brio-js/playground): this page links to it and previews its games.

## Develop

```bash
bun install
bun run dev            # bundles the engine into public/engine/, then starts Vite
bun run build          # type check, engine and vite build into dist/ (what Vercel runs)
npm run test:e2e       # Playwright in Chromium with SwiftShader; requests to the playground are stubbed
```

Set `BRIO_E2E_CHROMIUM` to use a Chromium that is already installed.

| Path | What it holds |
| --- | --- |
| `index.html`, `src/landing.ts` | The page |
| `src/strings.ts`, `src/i18n.ts` | English and Portuguese |
| `src/games.ts`, `public/games/<id>/poster.webp` | The gallery: a new game in the playground needs an entry and a poster here |
| `public/scenes/hot-spring.js` | The live scene, with the capybara and the araucárias of `public/games/araucaria-run/` |
| `public/templates/hello-brio/` | The code sample and its running copy |
| `src/links.ts` | The addresses of this site and of the playground |

## Engine version

The site runs the version of `@brio-js/core` pinned in `package.json`, and shows it. Dependabot proposes the new
version after each engine release. Vercel previews use the `next` version of the engine when it is newer. To try a
local engine build, run `npm pack` in a checkout of `brio-js/brio-js` and `bun add --no-save <path to the .tgz>` here.

## Deploy

Vercel project `brio-website`: production from `main`, a preview for every other branch.
