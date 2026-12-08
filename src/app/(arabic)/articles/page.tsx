import type { Metadata } from "next";
import { ArticlesIndexPage } from "@/components/articles-index-page";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "المقالات",
  description: "مقالات عن وكلاء الذكاء الاصطناعي وهندسة المنتجات والتحول الرقمي بقلم حبيب محمدوف.",
  alternates: {
    canonical: "/articles",
    languages: { ar: "/articles", en: "/en/articles" },
  },
};

export default function Page() {
  return <ArticlesIndexPage articles={articles} locale="ar" />;
}
