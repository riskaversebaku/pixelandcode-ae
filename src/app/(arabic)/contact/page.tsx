import type { Metadata } from "next";
import { ContactPage } from "@/components/contact-page";

export const metadata: Metadata = {
  title: "تواصل مع PIXEL & CODE",
  description: "ناقش مشروع هندسة برمجيات أو ذكاء اصطناعي أو أتمتة أو واجهات مؤسسية.",
  alternates: { canonical: "/contact", languages: { ar: "/contact", en: "/en/contact" } },
};

export default function Page() {
  return <ContactPage locale="ar" />;
}
