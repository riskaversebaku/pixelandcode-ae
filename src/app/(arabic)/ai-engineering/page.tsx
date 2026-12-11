import type { Metadata } from "next";
import { CapabilityPage } from "@/components/capability-page";
import { cmsPages } from "@/data/cms-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  cmsPages.aiEngineering.seo,
  "ar",
);

export default function Page() {
  return <CapabilityPage locale="ar" content={cmsPages.aiEngineering} />;
}
