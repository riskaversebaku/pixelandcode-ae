import type { Metadata } from "next";
import { ContactPage } from "@/components/contact-page";
import { cmsPages } from "@/data/cms-pages";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  cmsPages.contact.seo,
  "ar",
);

export default function Page() {
  return <ContactPage locale="ar" />;
}
