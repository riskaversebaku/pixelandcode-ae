import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Pixel & Code processes visitor, contact-form and analytics information.",
  alternates: {
    canonical: "/en/privacy/",
    languages: { ar: "/privacy/", en: "/en/privacy/" },
  },
};

export default function Page() {
  return <LegalPage locale="en" kind="privacy" />;
}
