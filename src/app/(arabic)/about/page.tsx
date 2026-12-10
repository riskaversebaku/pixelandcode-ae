import type { Metadata } from "next";
import { AboutPage } from "@/components/about-page";

export const metadata: Metadata = {
  title: "عن PIXEL & CODE",
  description: "شركة هندسة برمجيات وذكاء اصطناعي مسجلة في دبي ولها حضور هندسي في براغ.",
  alternates: { canonical: "/about", languages: { ar: "/about", en: "/en/about" } },
};

export default function Page() {
  return <AboutPage locale="ar" />;
}
