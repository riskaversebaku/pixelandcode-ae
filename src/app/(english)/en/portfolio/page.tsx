import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";
import { cmsPages } from "@/data/cms-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  cmsPages.portfolio.seo,
  "en",
);

export default function Page() {
  return <PortfolioPage locale="en" />;
}
