import type { Metadata } from "next";
import { CapabilityPage } from "@/components/capability-page";
import { cmsPages } from "@/data/cms-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  cmsPages.enterpriseEngineering.seo,
  "ar",
);

export default function Page() {
  return <CapabilityPage locale="ar" content={cmsPages.enterpriseEngineering} />;
}
