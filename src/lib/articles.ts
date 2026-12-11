import { cmsArticles } from "@/data/cms-articles";

export const articles = cmsArticles;

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
