# Seokmin Shin — research portfolio

Source for [seokminshin.github.io/portfolio](https://seokminshin.github.io/portfolio/): research
itinerary, publication list, and long-form essays on physical electrochemistry.

Built with Next.js 16 (App Router) and Tailwind CSS v4, exported as a static site and published to
GitHub Pages.

## Local development

Requires Node.js 22.18 or newer. The card generator imports `src/data/posts.ts` directly and relies
on Node's built-in type stripping; CI pins Node 24.

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:3000/portfolio — the `basePath` in
[`next.config.ts`](next.config.ts) applies in development too.

## Checks

| Command                 | What it does                                                            |
| ----------------------- | ----------------------------------------------------------------------- |
| `npm run lint`          | ESLint with `eslint-config-next` (core-web-vitals + TypeScript)         |
| `npm run check:privacy` | Fails on local filesystem paths in text files, or EXIF/GPS in `public/` |
| `npm run build`         | Static export to `out/`                                                 |
| `npm run og`            | Regenerates every social card under `public/`                           |

The first three run in CI on every pull request and on every push to `main`.

## Layout

```
src/app/                 Routes (App Router)
  page.tsx               Home
  research/              Research itinerary
  publications/          Publication list
  posts/                 Blog index + one directory per essay
  coco/                  Photo gallery
  layout.tsx             Shell, navigation, site-wide metadata
  portfolio.module.css   Shared shell and Home / Research styles
src/components/          SiteHeader, Essay (essay frame), Math (KaTeX), CVModal, PawIcon
src/data/posts.ts        Single source of truth for essays — data only, no imports
src/data/research.ts     Selected contributions shown on Research
src/lib/site.ts          Site constants, social-card wiring, per-page metadata
public/                  CV PDF and images, served under /portfolio/
  og-card.png            Default social card
  og/<slug>.png          One social card per essay
scripts/                 Repository checks and the card generator
```

### Adding an essay

1. Add an entry to the top of `posts` in [`src/data/posts.ts`](src/data/posts.ts).
2. Create `src/app/posts/<slug>/page.tsx`, export
   `export const metadata = postMetadata('<slug>')` from
   [`src/lib/site.ts`](src/lib/site.ts), and wrap the text in `<Essay slug="<slug>">` from
   [`src/components/Essay.tsx`](src/components/Essay.tsx). The frame adds the title, date, reading
   order, references and previous/next links, so the page only holds the text.
3. Run `npm run og` and commit the new `public/og/<slug>.png`.

The blog index and homepage cards read from `posts.ts`. The blog index lists the essays in reading
order (oldest first). Set `updated` when an essay is rewritten after publication. Home shows the introductory
chemical-capacitance essay and the most recent other published essay; if the introductory essay
is unpublished, it falls back to the two most recent essays. Optional `shortTitle` and
`shortExcerpt` fields provide compact labels without changing essay titles or social cards.
Research displays selected related reading and omits links to unpublished essays.

Research's selected contributions read from `src/data/research.ts`. Update that file to change
each study's question, approach, contribution, and scope.

### Unpublishing an essay

To take an essay off the site without losing it, two things have to happen,
because an essay is half data and half route:

1. Set `draft: true` on its entry in [`src/data/posts.ts`](src/data/posts.ts).
   `posts` is the published subset, so the blog index, the homepage cards, the
   research page, the sitemap and the card generator all drop it at once.
2. Move `src/app/posts/<slug>/` to `src/app/posts/_<slug>/`. A leading
   underscore makes it a private folder, which Next excludes from routing along
   with everything beneath it, so the route stops being exported.

Step 1 alone would leave the page reachable by direct URL; step 2 alone would
leave the index linking to a 404. Reverse both to republish.

The essay’s social card is deliberately left in `public/og/` — nothing links to
it while the essay is down, and it is needed again on republish.

### Images and assets

`public/` is copied verbatim into the export. Because `basePath` is `/portfolio`, `next/image`
`src` values and plain `href`s to static files include the prefix explicitly (for example
`/portfolio/coco/1.jpg`); `next/link` `href`s do not, since Next adds it automatically.

Photos must be stripped of EXIF before they are committed — `npm run check:privacy` enforces this.

### The social cards

Every page carries a 1200×630 Open Graph / Twitter card. Essays get their own card, titled with the
essay and tinted with its `themeColor`; every other page uses the shared `public/og-card.png`.

Both designs live in [`scripts/generate-og-image.mjs`](scripts/generate-og-image.mjs); run
`npm run og` to rebuild them. The script imports the essay list straight from
[`src/data/posts.ts`](src/data/posts.ts), which is why that file deliberately has no runtime imports
— it has to be loadable by a plain Node script as well as by Next. Metadata assembly lives in
[`src/lib/site.ts`](src/lib/site.ts), whose `social()` helper each page calls, and whose
`postCardPath()` derives an essay's card URL from the same slug the generator writes.

Two things to know before "simplifying" this to Next's `opengraph-image` route convention, both of
which were tried and reverted:

- Under `output: export` that convention emits an **extensionless** file (`out/opengraph-image`).
  GitHub Pages derives Content-Type from the extension, so scrapers do not get `image/png`.
- It only reaches pages that do not declare their own `openGraph`. Declaring one replaces the
  parent's wholesale, so every inner page silently loses its card. That is also why each page calls
  `social()` rather than relying on inheritance.

## Deployment

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) lints, runs the privacy check, builds,
verifies the shape of the export, and publishes `out/` to GitHub Pages. Pull requests run the same
checks without deploying.

> **Do not add `static_site_generator: next` to the `actions/configure-pages` step.** That input
> makes the action write its own `next.config.js` from a blank template — not from this repo's
> config — and Next loads `.js` in preference to `.ts`, so everything in
> [`next.config.ts`](next.config.ts) beyond `basePath` / `output` / `images.unoptimized` is silently
> discarded. That is how `trailingSlash` was dropped while CI stayed green. The "Verify export
> shape" step exists to catch a regression here.
