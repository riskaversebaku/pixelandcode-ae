# Pixel&Code AE

Bilingual Arabic/English website for Pixel&Code at
[pixelandcode.ae](https://pixelandcode.ae).

Arabic is the default locale. English pages live under `/en`.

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

## Hosting

The production site is intended to be served by GitHub Pages with the custom
domain `pixelandcode.ae`. The `public/CNAME` file is copied into every build.
