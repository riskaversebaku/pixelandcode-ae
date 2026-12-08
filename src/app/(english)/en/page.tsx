import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

export const metadata: Metadata = {
  alternates: {
    canonical: "/en",
    languages: { ar: "/", en: "/en" },
  },
};

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
