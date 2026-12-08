import { readFile, writeFile } from "node:fs/promises";

const baseUrl = "https://pixelandcode.ae";
const articles = JSON.parse(await readFile("src/data/articles.generated.json", "utf8"));
const projectSlugs = [
  "pandora-styling-studio",
  "questerland-reservation-platform",
  "drivvn-stellantis",
  "novartis-financial-platform",
  "colonnade-insurance",
  "enterprise-react-platform",
  "ai-agent-automation-platform",
  "propertyops",
  "estate-intelligence",
  "agent-reliability-lab",
  "users-widget",
  "test-crud",
  "dvd-rental-system",
];

const routes = [
  ["/", "/en"],
  ["/services/", "/en/services/"],
  ["/portfolio/", "/en/portfolio/"],
  ["/articles/", "/en/articles/"],
  ...projectSlugs.map((slug) => [`/portfolio/${slug}/`, `/en/portfolio/${slug}/`]),
  ...articles.map((article) => [`/articles/${article.slug}/`, `/en/articles/${article.slug}/`]),
];

const entries = routes.flatMap(([ar, en]) =>
  [ar, en].map(
    (path) => `  <url>
    <loc>${baseUrl}${path}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${baseUrl}${ar}" />
    <xhtml:link rel="alternate" hreflang="en" href="${baseUrl}${en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${ar}" />
    <changefreq>${path.includes("/articles/") && path !== "/articles/" ? "monthly" : "weekly"}</changefreq>
    <priority>${path === "/" || path === "/en/" ? "1.0" : "0.8"}</priority>
  </url>`,
  ),
).join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;

await writeFile("out/sitemap.xml", sitemap);
console.log(`Generated sitemap.xml with ${routes.length * 2} URLs`);
