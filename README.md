# Pixel&Code AE

Bilingual Arabic/English website for Pixel&Code at
[pixelandcode.ae](https://pixelandcode.ae).

Arabic is the default locale. English pages live under `/en`.

The redesign uses Next.js static export, Tailwind CSS, and Base UI. It includes
localized interactive previews for all 13 portfolio projects. Every project demo
is loaded lazily and uses local sample data only.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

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

## Demo architecture

Project metadata lives in `src/data/site-content.ts`. Each project has a typed
`demoKey` that maps to a lazy-loaded component in
`src/components/project-demo.tsx`. Demo components are isolated under
`src/components/demos/` so loading one project does not load the other twelve.

All demos are simulations. They do not make API calls, bookings, purchases, or
submissions.

## Visual QA

Reference captures are stored in `docs/screenshots/` and the project-by-project
checklist is in `docs/redesign-qa.md`.

## Hosting

The production site is intended to be served by GitHub Pages with the custom
domain `pixelandcode.ae`. The `public/CNAME` file is copied into every build.
