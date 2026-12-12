import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "كيف يتعامل Pixel & Code مع بيانات الزوار ونماذج التواصل والتحليلات.",
  alternates: {
    canonical: "/privacy/",
    languages: { ar: "/privacy/", en: "/en/privacy/" },
  },
};

export default function Page() {
  return <LegalPage locale="ar" kind="privacy" />;
}
