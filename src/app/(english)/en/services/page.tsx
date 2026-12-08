import type { Metadata } from "next";
import { ServicesPage } from "@/components/services-page";

export const metadata: Metadata = {
  title: "Software engineering services",
  description: "AI agents, digital products, SaaS platforms, integrations, experience engineering, QA and launch.",
  alternates: {
    canonical: "/en/services",
    languages: { ar: "/services", en: "/en/services" },
  },
};

export default function Page() {
  return <ServicesPage locale="en" />;
}
