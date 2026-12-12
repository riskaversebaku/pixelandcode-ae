import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const publicOnly = process.argv.includes("--public-only");
const settings = JSON.parse(
  await readFile("content/site-settings/settings.json", "utf8"),
);
const baseUrl = settings.siteUrl.replace(/\/$/, "");
const now = new Date().toISOString();

async function readCollection(name) {
  const directory = join("content", name);
  const files = (await readdir(directory))
    .filter((file) => file.endsWith(".json"))
    .sort();
  return Promise.all(
    files.map(async (file) =>
      JSON.parse(await readFile(join(directory, file), "utf8")),
    ),
  );
}

function xmlEscape(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function absolute(path) {
  return new URL(path, `${baseUrl}/`).toString();
}

function localizedPath(path, locale) {
  if (path === "/") return locale === "ar" ? "/" : "/en";
  const normalized = path.endsWith("/") ? path : `${path}/`;
  return locale === "ar" ? normalized : `/en${normalized}`;
}

const pages = await readCollection("pages");
const projects = await readCollection("projects");
const articles = await readCollection("articles");
const services = await readCollection("services");

const routes = [
  ...pages.map((page) => ({
    path: page.seo.canonicalPath || `/${page.pageKey}`,
    seo: page.seo,
    lastModified: now,
  })),
  ...["/privacy", "/cookie-policy"].map((path) => ({
    path,
    seo: {
      changeFrequency: "yearly",
      priority: 0.3,
    },
    lastModified: now,
  })),
  ...projects.map((project) => ({
    path: `/portfolio/${project.slug}`,
    seo: project.seo,
    lastModified: now,
  })),
  ...articles.map((article) => ({
    path: `/articles/${article.slug}`,
    seo: article.seo,
    lastModified: article.publishedAt,
  })),
];

const sitemapEntries = routes
  .flatMap((route) =>
    ["ar", "en"].map((locale) => {
      const arUrl = absolute(localizedPath(route.path, "ar"));
      const enUrl = absolute(localizedPath(route.path, "en"));
      return `  <url>
    <loc>${xmlEscape(absolute(localizedPath(route.path, locale)))}</loc>
    <lastmod>${xmlEscape(route.lastModified)}</lastmod>
    <xhtml:link rel="alternate" hreflang="ar" href="${xmlEscape(arUrl)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${xmlEscape(enUrl)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(arUrl)}" />
    <changefreq>${xmlEscape(route.seo.changeFrequency || "monthly")}</changefreq>
    <priority>${Number(route.seo.priority ?? 0.7).toFixed(1)}</priority>
  </url>`;
    }),
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries}
</urlset>
`;

const aiCrawlers = settings.searchProfile.aiCrawlers;
const robots = [
  "User-agent: *",
  "Allow: /",
  "Disallow: /admin/",
  "Disallow: /api/",
  "",
  ...aiCrawlers.flatMap((crawler) => [
    `User-agent: ${crawler}`,
    "Allow: /",
    "Disallow: /admin/",
    "",
  ]),
  `Sitemap: ${baseUrl}/sitemap.xml`,
  `Host: ${baseUrl}`,
  `LLMs-Txt: ${baseUrl}/llms.txt`,
  "",
].join("\n");

const pageLinks = pages
  .map(
    (page) =>
      `- [${page.seo.title.en}](${absolute(
        localizedPath(page.seo.canonicalPath || `/${page.pageKey}`, "en"),
      )}): ${page.seo.aiSummary.en}`,
  )
  .join("\n");

const serviceLinks = services
  .map(
    (service) =>
      `- ${service.title.en}: ${service.description.en} Keywords: ${service.keywords.en.join(", ")}`,
  )
  .join("\n");

const projectLinks = projects
  .map(
    (project) =>
      `- [${project.title.en}](${absolute(
        `/en/portfolio/${project.slug}`,
      )}): ${project.seo.aiSummary.en}`,
  )
  .join("\n");

const articleLinks = articles
  .map(
    (article) =>
      `- [${article.title.en}](${absolute(
        `/en/articles/${article.slug}`,
      )}): ${article.seo.aiSummary.en}`,
  )
  .join("\n");

const llms = `# ${settings.siteName.en}

> ${settings.searchProfile.description.en}

Pixel & Code is a Dubai-registered software engineering and AI company. Arabic is the default language at ${baseUrl}/; English content is available at ${baseUrl}/en.

## Core pages

${pageLinks}

## Services

${serviceLinks}

## Portfolio

${projectLinks}

## Articles

${articleLinks}

## Contact and authoritative profiles

- Email: ${settings.email}
- LinkedIn: ${settings.linkedinUrl}
- GitHub: ${settings.githubUrl}
- Sitemap: ${baseUrl}/sitemap.xml
- RSS feed: ${baseUrl}/rss.xml
- Structured data: Schema.org ProfessionalService, WebSite, WebPage, Service, CreativeWork and Article JSON-LD

## Primary topics

${settings.searchProfile.primaryTopics.en.map((topic) => `- ${topic}`).join("\n")}
`;

const fullSections = pages.map((page) => {
  const arUrl = absolute(
    localizedPath(page.seo.canonicalPath || `/${page.pageKey}`, "ar"),
  );
  const enUrl = absolute(
    localizedPath(page.seo.canonicalPath || `/${page.pageKey}`, "en"),
  );
  return `## ${page.seo.title.en}

Arabic: ${arUrl}
English: ${enUrl}

${page.seo.aiSummary.en}

Keywords: ${page.seo.keywords.en.join(", ")}`;
});

const articleBodies = articles.map(
  (article) => `## ${article.title.en}

URL: ${absolute(`/en/articles/${article.slug}`)}
Published: ${article.publishedAt}
Category: ${article.category.en}
Source: ${article.sourceUrl}

${article.bodyEn}`,
);

const llmsFull = `# Pixel & Code — full AI-readable reference

> ${settings.searchProfile.description.en}

${fullSections.join("\n\n")}

${articleBodies.join("\n\n")}
`;

const rssItems = articles
  .map(
    (article) => `    <item>
      <title>${xmlEscape(article.title.en)}</title>
      <link>${xmlEscape(absolute(`/en/articles/${article.slug}`))}</link>
      <guid>${xmlEscape(absolute(`/en/articles/${article.slug}`))}</guid>
      <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
      <category>${xmlEscape(article.category.en)}</category>
      <description>${xmlEscape(article.excerpt.en)}</description>
    </item>`,
  )
  .join("\n");

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xmlEscape(settings.siteName.en)} — Articles</title>
    <link>${baseUrl}/en/articles</link>
    <description>${xmlEscape(settings.searchProfile.description.en)}</description>
    <language>en</language>
${rssItems}
  </channel>
</rss>
`;

async function writeArtifact(name, content) {
  await mkdir("public", { recursive: true });
  await writeFile(join("public", name), content);
  if (!publicOnly) {
    await mkdir("out", { recursive: true });
    await writeFile(join("out", name), content);
  }
}

await Promise.all([
  writeArtifact("sitemap.xml", sitemap),
  writeArtifact("robots.txt", robots),
  writeArtifact("llms.txt", llms),
  writeArtifact("llms-full.txt", llmsFull),
  writeArtifact("rss.xml", rss),
]);

console.log(
  `Generated sitemap.xml with ${routes.length * 2} URLs, robots.txt, llms.txt, llms-full.txt and rss.xml`,
);
