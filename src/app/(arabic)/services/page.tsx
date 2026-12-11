import type { Metadata } from "next";
import { ServicesPage } from "@/components/services-page";
import { cmsPages } from "@/data/cms-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  cmsPages.services.seo,
  "ar",
);

export default function Page() {
  return <ServicesPage locale="ar" />;
}
