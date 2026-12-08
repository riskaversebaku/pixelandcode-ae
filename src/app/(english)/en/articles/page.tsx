import type { Metadata } from "next";
import { ArticlesIndexPage } from "@/components/articles-index-page";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Articles",
  description: "Essays on AI agents, product engineering and digital transformation by Habib Mammadov.",
  alternates: {
    canonical: "/en/articles",
    languages: { ar: "/articles", en: "/en/articles" },
  },
};

export default function Page() {
  return <ArticlesIndexPage articles={articles} locale="en" />;
}
