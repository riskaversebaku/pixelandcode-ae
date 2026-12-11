import type { Metadata } from "next";
import { ArticlesIndexPage } from "@/components/articles-index-page";
import { cmsPages } from "@/data/cms-pages";
import { articles } from "@/lib/articles";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  cmsPages.articles.seo,
  "en",
);

export default function Page() {
  return <ArticlesIndexPage articles={articles} locale="en" />;
}
