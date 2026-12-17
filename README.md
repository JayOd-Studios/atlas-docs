# Atlas Docs — sample documentation site

A sample docs site built with Next.js and React: a fixed navigation rail with
search, three client-side pages (deploy, install, errors), tabbed package-manager
commands, copyable code blocks, a sticky on-this-page rail, prev/next pagers and
a persisted light/dark theme. It is a **portfolio template** — Atlas is fictional
and no command in it works.

- Sector: Developer documentation / product docs
- Stack: Next.js 16 (App Router, static export) + React 19.3, Tailwind CSS 4 + shadcn/ui, Motion. No webfonts, no CDN, no search service.
- Local dev: `npm install` then `npm run dev` at <http://localhost:3004/atlas-docs/>
- Build: `npm run build` (runs `next build` with static export, writes `out/`,
  then publishes the exported files to this folder's root for GitHub Pages)
- Source: `app/` (App Router entry) and `app/src/` (components, data, styles)

## The brand, as written

| Item | Value |
| --- | --- |
| Name | Atlas |
| One-liner | Deploy a build to the region you name, in one command. |
| Audience | Developers evaluating a deployment platform; Node 20+, comfortable in a terminal. |
| Tone | Direct, technical, no marketing adjectives. Short paragraphs, real outputs. |
| Palette (light) | White `#FFFFFF`, ink `#121826`, muted `#5B6675`, indigo `#4F46E5` |
| Palette (dark) | Ink `#0A0E15`, raised `#101722`, indigo-light `#A5B4FC` |
| Type | System sans, 15.5px/1.7; monospace for code, labels and versions |
| Measure | 760px body column, 68ch paragraphs |

### Screen inventory

1. **Top bar** — brand with "Docs" tag, Guides / API / Changelog, version pill, theme toggle, dashboard link.
2. **Sidebar** — search, grouped navigation (Getting started, Guides, API reference, More), status line.
3. **Deploy guide** — lead, prerequisites, three numbered steps, flag table, verification output, pager, helpful vote.
4. **Install guide** — npm / pnpm / bun tabs, requirements table, verify, troubleshooting note.
5. **Errors reference** — JSON error body, code table, CLI exit codes, retry guidance.
6. **On this page** — sticky rail that belongs to each article, with active-section tracking.
7. **Theme** — light and dark, set before first paint, remembered in `localStorage`.

### Sample content

- CLI: `atlas login`, `atlas deploy --region "eu-west" --prod`, `atlas deploys list --limit 3`.
- Flags: `--region`, `--prod`, `--dry-run`, `--env`.
- Errors: `ATL-401` auth, `ATL-409` deploy in progress, `ATL-422` missing build output, `ATL-429` rate limit, `ATL-503` region unavailable.
- Exit codes: 0 success, 1 build failed, 2 invalid flags, 3 auth failure.

## Next.js structure

| File | Role |
| --- | --- |
| `app/layout.jsx` | Root layout, metadata, theme boot script and global CSS import. |
| `app/page.jsx` | Renders the Atlas Docs app. |
| `app/icon.svg` | Favicon. |
| `app/src/App.jsx` | Client state: page routing, search, theme, mobile nav, active TOC. |
| `app/src/data.js` | Page order, titles, navigation groups, TOC items and section-to-page map. |
| `app/src/components/DeployGuide.jsx` | Deploy guide content. |
| `app/src/components/InstallGuide.jsx` | Install guide content and package-manager tabs. |
| `app/src/components/ErrorsGuide.jsx` | Errors reference content. |
| `app/src/components/CodeBlock.jsx` | Copyable code block with shadcn Tabs and clipped reveal. |
| `app/src/components/DocHeading.jsx` | Heading with animated accent rule. |
| `app/src/components/TableWrap.jsx` | Keyboard-accessible scrolling table region. |
| `app/src/components/Toc.jsx` | Sticky on-this-page rail with animated active marker. |
| `app/src/components/Helpful.jsx` | Helpful vote control. |
| `app/src/components/ScrollChrome.jsx` | Top scroll progress bar and sidebar progress rail. |
| `app/src/useReducedMotion.js` | Reduced-motion preference hook. |
| `app/src/styles.css` | Existing Atlas styles plus Tailwind 4 theme tokens and motion layer. |
| `next.config.mjs` | Static export, `/atlas-docs` base path and unoptimized images. |
| `postcss.config.mjs` | Tailwind CSS 4 PostCSS plugin. |
| `components.json` | shadcn/ui configuration. |
| `components/ui/` | shadcn/ui Button, Input and Tabs. |
| `lib/utils.js` | shadcn/ui `cn` helper. |

`next.config.mjs` sets `output: "export"` and the `/atlas-docs` base path so the
static export works at the GitHub Pages project URL. `scripts/publish.mjs`
copies the exported files from `out/` into the repo root. Those root files are
generated — edit `app/` instead. Keep the exported root files committed so
GitHub Pages continues to serve the site directly from `main`.

## Motion

The motion layer is restrained and useful, not decorative:

- A top scroll progress bar and a sidebar progress rail show reading position.
- The sticky table of contents tracks the visible section and slides its accent
  marker between links.
- Section headings draw an accent rule as they enter view.
- Code blocks reveal with a small clip-and-slide, not a fade.
- Buttons and tabs use shadcn/ui components with Tailwind utilities.

`prefers-reduced-motion` removes the springs, transitions and scroll animation,
shows headings and code blocks in their final state, and uses instant jumps for
in-page links.

## What to show it for

Pitch this at developer-tool companies and anyone with an API: it demonstrates
information architecture, code blocks that are actually readable in both themes,
a search that narrows without a search service, sensible error documentation,
tabbed install commands, and an accessibility pass (skip link, labelled search,
keyboard-scrollable tables and code blocks, focus styles, reduced motion).

## Make it yours

- Pages: update `order`, `titles`, `navGroups`, `tocByPage` and `sectionPage` in
  `app/src/data.js`, then edit the three guide components.
- Search: it currently matches sidebar link text. For real search, index headings
  and body copy, or point it at Algolia/Pagefind and keep the same input.
- Code: the `.tok-*` classes are manual syntax colours; no highlighting library
  ships here.
- Brand: the indigo `--accent`, the title in `app/layout.jsx`, the version pill
  and the footer disclosure.
- Deploy: run `npm run build`, then commit the source and the generated root export.

## Limits

Three pages, no versioned content, no MDX, no generated API reference, no
analytics and no backend search. The theme choice persists in `localStorage`;
everything else resets on reload.
