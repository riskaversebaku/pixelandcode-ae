import type { Metadata } from "next";
import { AboutPage } from "@/components/about-page";

export const metadata: Metadata = {
  title: "About PIXEL & CODE",
  description: "A Dubai-registered software engineering and AI company with an engineering presence in Prague.",
  alternates: { canonical: "/en/about", languages: { ar: "/about", en: "/en/about" } },
};

export default function Page() {
  return <AboutPage locale="en" />;
}
