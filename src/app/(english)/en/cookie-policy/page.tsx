import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "Analytics, marketing and necessary cookie categories and consent controls.",
  alternates: {
    canonical: "/en/cookie-policy/",
    languages: { ar: "/cookie-policy/", en: "/en/cookie-policy/" },
  },
};

export default function Page() {
  return <LegalPage locale="en" kind="cookies" />;
}
