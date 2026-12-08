import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";

export const metadata: Metadata = {
  title: "الأعمال والمشاريع",
  description: "مشاريع Pixel&Code ومساهماتها في المنتجات الرقمية والذكاء الاصطناعي والمنصات المؤسسية.",
  alternates: {
    canonical: "/portfolio",
    languages: { ar: "/portfolio", en: "/en/portfolio" },
  },
};

export default function Page() {
  return <PortfolioPage locale="ar" />;
}
