import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { ar: "/", en: "/en" },
  },
};

export default function ArabicHomePage() {
  return <HomePage locale="ar" />;
}
