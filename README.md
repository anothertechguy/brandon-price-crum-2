# Brandon Price-Crum, Esq.

Marketing site for a trial attorney and partner with Serious Injury Law Group,
practising in Alabama and Georgia.

Every page is prerendered to static HTML at build time, so the deployed site is
plain files — no server process, no runtime data fetching, and no third-party
requests at all (fonts and photographs are served from this repo).

## Content is sourced, not written

An attorney's website is legal advertising, and unverifiable statements about
results, experience or credentials are the category most likely to draw a bar
complaint. So:

- **[`src/content/site.ts`](src/content/site.ts) is the single source of truth
  for every word on the site.** Pages import from it; they do not hard-code copy.
- **[`CONTENT-SOURCES.md`](CONTENT-SOURCES.md) maps every claim to a source.**
  If a fact is not in that file, it does not go on the site.
- Anything awaiting client confirmation is marked `UNVERIFIED:` in a comment
  rather than quietly published.

There are deliberately no figures for money recovered, cases won, or years in
practice anywhere on this site.

## Develop

```sh
npm install
npm run dev
```

`predev` regenerates the photographs first, so the first run takes a moment.

| Command             | Does                                                   |
| ------------------- | ------------------------------------------------------ |
| `npm run dev`       | Dev server on http://localhost:5173 (`PORT` overrides) |
| `npm run build`     | Regenerates photos, then prerenders every route        |
| `npm run preview`   | Serves the production build                            |
| `npm run photos`    | Rebuilds `public/photos/` + `src/lib/photos.ts`        |
| `npm run typecheck` | `tsc --noEmit`                                         |
| `npm run lint`      | ESLint                                                 |

## Photographs

Originals live in `assets/photos/` and never ship. `npm run photos` generates
responsive AVIF/WebP/JPEG derivatives into `public/photos/` plus a typed
manifest at `src/lib/photos.ts` carrying dimensions, alt text, a focal point and
an inline blurred placeholder.

To add or replace one: drop the `.jpg` into `assets/photos/`, add an entry to
`META` in [`scripts/build-photos.mjs`](scripts/build-photos.mjs) (alt text is
required — the script fails without it), and re-run `npm run photos`.

## Deploying to a subpath

GitHub Pages serves project repos from `/<repo>/`. Both variables stay unset for
production on the real domain:

```sh
BASE_PATH=/brandon-price-crum-2/ SITE_URL=https://anothertechguy.github.io/brandon-price-crum-2 npm run build
```

## Built with

TanStack Start · React · Tailwind CSS · TypeScript · Vite
