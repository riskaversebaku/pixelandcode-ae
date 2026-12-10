import type { Metadata } from "next";
import { ContactPage } from "@/components/contact-page";

export const metadata: Metadata = {
  title: "Contact PIXEL & CODE",
  description: "Discuss a software engineering, AI integration, automation or enterprise frontend project.",
  alternates: { canonical: "/en/contact", languages: { ar: "/contact", en: "/en/contact" } },
};

export default function Page() {
  return <ContactPage locale="en" />;
}
