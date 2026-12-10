import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetailPage } from "@/components/article-detail-page";
import { articles, getArticle } from "@/lib/articles";
import { localizedArticleExcerpt, localizedArticleTitle } from "@/data/article-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return {
    title: localizedArticleTitle("en", article),
    description: localizedArticleExcerpt("en", article),
    alternates: {
      canonical: `/en/articles/${slug}`,
      languages: {
        ar: `/articles/${slug}`,
        en: `/en/articles/${slug}`,
      },
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  return <ArticleDetailPage article={article} locale="en" />;
}
