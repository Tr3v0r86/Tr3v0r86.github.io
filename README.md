# Trevor Cardozo · the curated exhibition

A static portfolio generated with Node 24 from one validated catalogue. The home page is a curated exhibition, `/work/` holds the whole collection with filters and a grid or list view, and each project has one complete page at `/work/<slug>/`. About and 404 complete the site.

## Development

Run `npm ci`, `npm run check`, then `npm run test:e2e` (install Playwright Chromium first if needed). `npm run preview` serves `dist/` at localhost:4173; set `PORT` for another port. Rebuild after source changes. Never edit generated output.

To build next to someone else, give each build its own folder: `DIST=.local/dist-a node scripts/build.mjs`, then `DIST=.local/dist-a PORT=4191 node scripts/serve.mjs`. `PAGES=slug,slug` loads only those project modules while you work. Releases set neither.

## Adding a project

1. Add an entry to `content/projects.json` and its slug to `expectedSlugs`. Besides facts and cleared media it needs:
   - `tier`: `Signature` (eight at most), `Selected` or `Workbench`
   - `layout`: `object`, `digital`, `investigation` or `world`
   - `categories`: one or more of `Objects`, `Software`, `Education`, `Experiments`
   - `related`: two slugs, related work first, then something different
   - `order`: its rank inside the tier (any unused number)
   - `featured`: `false` keeps it off the home page; it still appears on `/work/`
2. That is enough for a working page. For its own composition add `src/pages/<slug>.mjs`, with `<slug>.css` and `<slug>.js` beside it if needed. They are found automatically.

The build stops on an unknown or missing value, a recommendation that points nowhere, or a ninth Signature project.

Summaries are one paragraph, at most 90 words. Keep the school concept and the media databank anonymous, including metadata and links. Say what every picture is: photo, CAD render, simulator, concept or AI-generated.

## Where things live

| File | Owns |
|---|---|
| `src/templates.mjs`, `src/styles.css` | Document, header, footer, About, 404, tokens and type |
| `src/exhibition.mjs`, `.css` | Home and the work index |
| `src/cases.mjs`, `src/cases.css` | The frame around every project page and the standard compositions |
| `src/case-kit.mjs` | The parts pages are composed from |
| `src/pages/` | One module per art-directed project |
| `src/curation.mjs` | Tier, layout and category rules |
| `src/seo.mjs` | Search metadata |
| `scripts/media.mjs` | Metadata-free image variants |

## Verification and release

`npm run check` validates the catalogue and builds the site. `npm run test:e2e` checks browser behaviour and accessibility. Review visuals and copy before release. Preserve CNAME `trevorcardozo.com`. Never generate a root `/turnkeep/` directory: a separate project owns that route and its setup page.

Main pushes build artifacts only; deployment is manual through the Pages workflow. Push, Pages configuration changes and deployment require explicit authorisation. After an approved deployment check `/`, `/work/`, every project route, `/about/` and the 404.

## Type

Headings, project names and short key phrases use Trevor Hand, a font made from Trevor's handwriting (`public/fonts/trevor-hand-bold.woff2`, `--display`). Everything read at length, every control, every number and every redrawn device screen uses Hanken Grotesk (`--font`). Don't set body text, captions or buttons in the handwriting, and keep it at 20px or larger.
