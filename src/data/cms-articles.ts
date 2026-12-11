import { parseMDX } from "@tinacms/mdx";
import beyondTheChatbot from "../../content/articles/beyond-the-chatbot-building-an-operations-platform-that-knows-when-to-stop.json";
import theInvisibleSoftwareCompany from "../../content/articles/the-invisible-software-company.json";
import theNextAiOpportunity from "../../content/articles/the-next-ai-opportunity-is-not-another-chatbot-it-is-the-work-that-continues-after-everyon.json";
import whatHappensToWebsites from "../../content/articles/what-happens-to-websites-and-mobile-apps-when-ai-becomes-the-interface.json";
import whatIfTalking from "../../content/articles/what-if-talking-becomes-the-new-user-interface.json";
import yourAiAgent from "../../content/articles/your-ai-agent-is-running-but-can-you-trust-it.json";
import yourBusinessHasFiveSystems from "../../content/articles/your-business-has-five-systems-why-does-it-still-need-excel-to-make-a-decision.json";
import yourEcommercePlatform from "../../content/articles/your-e-commerce-platform-has-a-website-but-can-an-ai-agent-understand-it.json";
import yourNextCustomerOnboarding from "../../content/articles/your-next-customer-onboarding-feature-might-be-a-button-verify-with-eu-wallet.json";
import type { Article, ArticleBlock } from "@/data/article-meta";
import type { SeoContent } from "@/lib/seo-types";

type AstNode = {
  type?: string;
  text?: string;
  value?: string;
  children?: AstNode[];
};

type ArticleRecord = {
  slug: string;
  title: { ar: string; en: string };
  excerpt: { ar: string; en: string };
  category: { ar: string; en: string };
  tone: Article["tone"];
  sourceUrl: string;
  publishedAt: string;
  readingMinutes: number;
  coverUrl?: string;
  localCover: string;
  bodyEn: string;
  seo: SeoContent;
};

const articleBodyField = {
  type: "rich-text" as const,
  name: "bodyEn",
  parser: { type: "markdown" as const },
  overrides: {
    headingLevels: ["h2", "h3", "h4"] as Array<"h2" | "h3" | "h4">,
  },
};

function textContent(node: AstNode): string {
  if (typeof node.text === "string") return node.text;
  if (typeof node.value === "string") return node.value;
  return (node.children ?? []).map(textContent).join("");
}

function astToBlocks(value: unknown): ArticleBlock[] {
  const root = value as AstNode;
  const blocks: ArticleBlock[] = [];

  for (const node of root.children ?? []) {
    if (!node.type) continue;
    if (/^h[1-6]$/.test(node.type)) {
      blocks.push({ type: "heading", text: textContent(node) });
      continue;
    }
    if (node.type === "p") {
      blocks.push({ type: "paragraph", text: textContent(node) });
      continue;
    }
    if (node.type === "blockquote") {
      blocks.push({ type: "quote", text: textContent(node) });
      continue;
    }
    if (node.type === "ul" || node.type === "ol") {
      const items = (node.children ?? [])
        .map(textContent)
        .filter(Boolean);
      blocks.push({ type: "list", items });
      continue;
    }
    const text = textContent(node);
    if (text) blocks.push({ type: "paragraph", text });
  }

  return blocks;
}

function articleFromRecord(
  record: ArticleRecord,
): Article {
  return {
    slug: record.slug,
    title: record.title,
    url: record.sourceUrl,
    publishedAt: record.publishedAt,
    coverUrl: record.coverUrl ?? null,
    localCover: record.localCover,
    excerpt: record.excerpt,
    readingMinutes: record.readingMinutes,
    category: record.category,
    tone: record.tone,
    seo: record.seo,
    blocks: astToBlocks(
      parseMDX(record.bodyEn, articleBodyField, (url) => url),
    ),
  };
}

const rawArticles = [
  beyondTheChatbot,
  yourAiAgent,
  yourNextCustomerOnboarding,
  yourBusinessHasFiveSystems,
  yourEcommercePlatform,
  theInvisibleSoftwareCompany,
  theNextAiOpportunity,
  whatIfTalking,
  whatHappensToWebsites,
] as unknown as ArticleRecord[];

export const cmsArticles = rawArticles.map(articleFromRecord);
