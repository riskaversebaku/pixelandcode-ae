import { mkdir, writeFile } from "node:fs/promises";
import { load } from "cheerio";

const PROFILE_URL =
  "https://www.linkedin.com/in/habib-mammadov-68654a3b/recent-activity/articles/";
const OUTPUT_FILE = "src/data/articles.generated.json";
const COVER_DIR = "public/articles";
const USER_AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) PixelAndCodeSiteSync/1.0";

async function fetchPage(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent": USER_AGENT,
      accept: "text/html,application/xhtml+xml",
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}): ${url}`);
  }

  return response.text();
}

function safeSlug(title, fallback) {
  return (
    title
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 90) || fallback
  );
}

function parseArticle(html, metadata, index) {
  const $ = load(html);
  const blocks = [];

  $("[data-test-id='article-content-blocks']")
    .children()
    .each((_, element) => {
      const node = $(element);
      const heading = node.find("h1, h2, h3, h4").first();
      const list = node.find("ul, ol").first();
      const quote = node.find("blockquote").first();

      if (heading.length) {
        blocks.push({ type: "heading", text: heading.text().trim() });
        return;
      }

      if (list.length) {
        const items = list
          .find("li")
          .map((__, item) => $(item).text().trim())
          .get()
          .filter(Boolean);

        if (items.length) {
          blocks.push({ type: "list", items });
          return;
        }
      }

      if (quote.length) {
        blocks.push({ type: "quote", text: quote.text().trim() });
        return;
      }

      const text = node.text().replace(/\s+/g, " ").trim();
      if (text) {
        blocks.push({ type: "paragraph", text });
      }
    });

  const firstUsefulParagraph = blocks.find(
    (block) => block.type === "paragraph" && block.text.length > 120,
  );
  const words = blocks.reduce((count, block) => {
    const text = block.type === "list" ? block.items.join(" ") : block.text;
    return count + text.split(/\s+/).filter(Boolean).length;
  }, 0);

  return {
    slug: safeSlug(metadata.headline, `linkedin-article-${index + 1}`),
    title: metadata.headline,
    url: metadata.url,
    publishedAt: metadata.datePublished,
    coverUrl: metadata.image?.url ?? null,
    localCover: `/articles/linkedin-${String(index + 1).padStart(2, "0")}.jpg`,
    excerpt: firstUsefulParagraph?.text ?? blocks[1]?.text ?? blocks[0]?.text ?? "",
    readingMinutes: Math.max(1, Math.ceil(words / 220)),
    blocks,
  };
}

async function downloadCover(coverUrl, destination) {
  if (!coverUrl) return;

  try {
    const response = await fetch(coverUrl, {
      headers: {
        "user-agent": USER_AGENT,
        referer: "https://www.linkedin.com/",
      },
    });

    if (!response.ok) return;
    await writeFile(destination, Buffer.from(await response.arrayBuffer()));
  } catch {
    // The article still receives a designed fallback gradient if a cover is unavailable.
  }
}

await mkdir(COVER_DIR, { recursive: true });
await mkdir("src/data", { recursive: true });

const profileHtml = await fetchPage(PROFILE_URL);
const $ = load(profileHtml);
const schema = JSON.parse($("script[type='application/ld+json']").first().text());
const articleMetadata = schema["@graph"].filter((item) => item["@type"] === "Article");

const articles = [];
for (const [index, metadata] of articleMetadata.entries()) {
  process.stdout.write(`Syncing ${metadata.headline}... `);
  const articleHtml = await fetchPage(metadata.url);
  const article = parseArticle(articleHtml, metadata, index);
  await downloadCover(article.coverUrl, `public${article.localCover}`);
  articles.push(article);
  process.stdout.write(`${article.blocks.length} blocks\n`);
}

await writeFile(OUTPUT_FILE, `${JSON.stringify(articles, null, 2)}\n`);
console.log(`Synced ${articles.length} LinkedIn articles to ${OUTPUT_FILE}`);
