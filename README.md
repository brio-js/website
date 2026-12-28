<p align="center">
    <a href="https://briojs.gregorium.com/"><img src="https://raw.githubusercontent.com/brio-js/.github/main/brand/covers/website.jpg" alt="Where BrioJS says hello. The landing page in a browser window, with its live island scene." width="100%"></a>
</p>

<h1 align="center">BrioJS Website</h1>

<p align="center">
    <strong>The landing page of BrioJS, with the engine running inside it.</strong>
</p>

<p align="center">
    <a href="https://github.com/brio-js/website/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/brio-js/website/ci.yml?branch=main&label=CI&labelColor=241c15" alt="CI"></a>
    <a href="https://briojs.gregorium.com/"><img src="https://img.shields.io/badge/live-briojs.gregorium.com-dc5a2a?labelColor=241c15" alt="Live site"></a>
    <a href="https://github.com/brio-js/website/blob/main/LICENSE.txt"><img src="https://img.shields.io/badge/license-MIT-dc5a2a?labelColor=241c15" alt="License: MIT"></a>
</p>

<p align="center">
    <a href="https://briojs.gregorium.com/"><strong>Visit it</strong></a> ·
    <a href="https://briojs.gregorium.com/?lang=pt"><strong>In Portuguese</strong></a> ·
    <a href="#develop"><strong>Develop</strong></a> ·
    <a href="#deploy"><strong>Deploy</strong></a>
</p>

---

The landing page of [BrioJS](https://github.com/brio-js/core): the project story, a live WebGL2 scene, a code sample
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
local engine build, run `npm pack` in a checkout of `brio-js/core` and `bun add --no-save <path to the .tgz>` here.

## Deploy

Vercel project `brio-website`: production from `main`, a preview for every other branch.

## The BrioJS family

| Repository | What it is |
| --- | --- |
| [![core](https://img.shields.io/badge/core-f19a32?style=flat-square)](https://github.com/brio-js/core) | The engine: 2D, 3D, ECS, WebGL2, audio, input and save states |
| [![xr](https://img.shields.io/badge/xr-b8436b?style=flat-square)](https://github.com/brio-js/xr) | Virtual reality through WebXR |
| [![mcp](https://img.shields.io/badge/mcp-2f5c40?style=flat-square)](https://github.com/brio-js/mcp) | The Model Context Protocol server, which connects AI agents to a game |
| [![playground](https://img.shields.io/badge/playground-2c7a7b?style=flat-square)](https://github.com/brio-js/playground) | The IDE in the browser, the player and the demo games |
| [![website](https://img.shields.io/badge/website-dc5a2a?style=flat-square)](https://github.com/brio-js/website) | **The landing page** (you are here) |
| [![benchmark](https://img.shields.io/badge/benchmark-7a4fa3?style=flat-square)](https://github.com/brio-js/benchmark) | Brio Bench: real game scenes, measured on your GPU |
| [![.github](https://img.shields.io/badge/.github-7c6b5a?style=flat-square)](https://github.com/brio-js/.github) | Shared workflows, templates and brand |

## License

[MIT](./LICENSE.txt)
