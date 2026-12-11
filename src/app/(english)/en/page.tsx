import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { cmsPages } from "@/data/cms-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(cmsPages.home.seo, "en");

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
