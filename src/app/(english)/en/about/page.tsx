import type { Metadata } from "next";
import { AboutPage } from "@/components/about-page";
import { cmsPages } from "@/data/cms-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  cmsPages.about.seo,
  "en",
);

export default function Page() {
  return <AboutPage locale="en" />;
}
