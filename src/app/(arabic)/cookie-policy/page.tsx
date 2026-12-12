import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "سياسة ملفات تعريف الارتباط",
  description: "فئات ملفات تعريف الارتباط والتحليلات والتسويق وإدارة الموافقة.",
  alternates: {
    canonical: "/cookie-policy/",
    languages: { ar: "/cookie-policy/", en: "/en/cookie-policy/" },
  },
};

export default function Page() {
  return <LegalPage locale="ar" kind="cookies" />;
}
