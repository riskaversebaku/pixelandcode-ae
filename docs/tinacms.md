# TinaCMS integration

Pixel&Code uses TinaCMS Cloud with Git-backed content. This is required because
the production site is a static Next.js export on GitHub Pages and cannot host a
Node.js or Python CMS server.

The CMS is integrated without switching the live site to its content yet. Existing
pages continue to read `src/data/site-content.ts`, `src/data/article-meta.ts` and
`src/data/articles.generated.json` until the planned migration is complete.

## Content model

Tina is ready for four collections:

- Projects: `content/projects`
- LinkedIn articles: `content/articles`
- Website pages and SEO: `content/pages`
- Services: `content/services`
- Site settings: `content/site-settings`

Each content record stores Arabic and English fields together. Arabic remains
the default locale and English remains available at `/en`.

## Local editing

Node.js 22 or newer is required.

```bash
npm install
npm run dev
```

Open `http://localhost:3000/admin/index.html` for the CMS and
`http://localhost:3000` for the Arabic site. Local edits are written to the
`content/` directory.

Use `npm run dev:site` when only the Next.js site is needed.

## Tina Cloud setup

1. Create a Tina Cloud project at <https://app.tina.io> and connect the
   `riskaversebaku/pixelandcode-ae` GitHub repository.
2. Use `main` as the production branch.
3. Add the public client ID as the GitHub Actions repository variable
   `NEXT_PUBLIC_TINA_CLIENT_ID`.
4. Create a read-only Tina token and add it as the GitHub Actions secret
   `TINA_TOKEN`.
5. Run the deployment workflow again. The CMS is then published at
   `https://pixelandcode.ae/admin/`.

For local production-client builds, copy `.env.example` to `.env.local` and fill
both values. Never commit `TINA_TOKEN`.

When credentials are absent, `npm run build` still validates the schema and
static export. It intentionally omits the cloud admin bundle so production does
not expose a nonfunctional editor.

## Static deployment

`npm run build` runs the Tina build before the Next.js export. Tina writes its
admin bundle to `public/admin`, which is copied into `out/admin` for GitHub
Pages. Generated admin files and Tina's generated TypeScript client are ignored
by Git and rebuilt for each deployment.

## Migration boundary

The migration copies the existing 13 projects, nine LinkedIn article snapshots,
six services, nine public pages and global site settings into the Tina
collections:

```bash
npm run migrate:tina
```

The public pages read directly from the migrated Git-backed records. Editing a
page, project, service, article or global label in Tina changes the source used
by the next static build.

Interactive demo fixtures remain code-driven because they are illustrative
application data rather than editable marketing content. Their project titles,
descriptions, tasks, technologies and claims are managed in Tina.

Arabic article bodies are marked `pending` because the current archive contains
Arabic titles and excerpts, but the complete article bodies are English
LinkedIn snapshots.

`npm run migrate:tina` is a one-time migration seed. Running it after editors
have changed CMS content will restore the recorded values from the migration
script.
