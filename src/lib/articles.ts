import rawArticles from "@/data/articles.generated.json";
import type { Article } from "@/data/article-meta";

export const articles = rawArticles as Article[];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
