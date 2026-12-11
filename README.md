# Pixel&Code AE

Bilingual Arabic/English website for Pixel&Code at
[pixelandcode.ae](https://pixelandcode.ae).

Arabic is the default locale. English pages live under `/en`.

The redesign uses Next.js static export, Tailwind CSS, and Base UI. It includes
bilingual corporate, capability, portfolio, case-study, article and contact pages.

Both locales use Noto Kufi Arabic, including its Latin glyphs, for all site UI.
Use size and weight for hierarchy rather than introducing a separate display or label font.
The shared visual system uses warm black, ivory and a red accent. The moving
gradient, pixels and code sit behind each page's hero content (not in a separate
banner). The code texture uses one repeating SVG layer with a few typing overlays;
small screens keep the texture static, and reduced-motion preferences disable motion.
The homepage selected-work section is text-led: use typographic company marks,
project context, technology and factual AI-integration status instead of screenshots.
The bilingual `/portfolio/` page follows the same system, and project detail pages
lead with contribution, technology, AI status and verified case-study context.
Portfolio listings and case-study headers intentionally avoid screenshots. Project
detail pages can include an interactive local preview or a documented live integration
when the source product supports safe embedding.

## Local development

Node.js 22 or newer is required for TinaCMS.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
The CMS is available at [http://localhost:3000/admin/index.html](http://localhost:3000/admin/index.html).
Use `npm run dev:site` to run only the Next.js site.

## LinkedIn article mirror

The article archive is generated from the public LinkedIn article index:

```bash
npm run sync:articles
```

The command refreshes `src/data/articles.generated.json` and downloads available
cover images into `public/articles/`.

## Build

```bash
npm run build
```

The static site is exported to `out/`.

## Analytics

The production site loads GA4 measurement ID `G-MPT9SEK5T1` after hydration and
only on `pixelandcode.ae` / `www.pixelandcode.ae`. It records initial and
client-side navigation page views plus `contact_email_click` events. Override
the ID with `NEXT_PUBLIC_GA_MEASUREMENT_ID` if the property changes.

Google Tag Manager container `GTM-W3H5B55R` is also installed on the production
domain. Override it with `NEXT_PUBLIC_GTM_CONTAINER_ID` when needed.

## Demo architecture

Project metadata lives in `src/data/site-content.ts`. Projects with a preview use
a typed `demoKey` that maps to a lazy-loaded component in
`src/components/project-demo.tsx`. Demo components are isolated under
`src/components/demos/` so loading one project does not load unrelated previews.
The Questerland case study clearly separates its safe local preview from the live
reservation application, which can create real reservations.

## Visual QA

Reference captures are stored in `docs/screenshots/` and the project-by-project
checklist is in `docs/redesign-qa.md`.

## Hosting

The production site is intended to be served by GitHub Pages with the custom
domain `pixelandcode.ae`. The `public/CNAME` file is copied into every build.

## CMS

TinaCMS Cloud is integrated as the Git-backed editor for public pages, SEO,
projects, LinkedIn articles, services and global site settings. The website
reads its page copy and structured records from `content/`. See
[docs/tinacms.md](docs/tinacms.md) for local setup and Tina Cloud configuration.
