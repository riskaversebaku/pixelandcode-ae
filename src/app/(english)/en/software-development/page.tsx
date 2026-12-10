import type { Metadata } from "next";
import { CapabilityPage, capabilityContent } from "@/components/capability-page";

export const metadata: Metadata = {
  title: "Custom Software Development",
  description: "Tailored enterprise applications, SaaS platforms, customer portals, internal tools, APIs and integrations.",
  alternates: { canonical: "/en/software-development", languages: { ar: "/software-development", en: "/en/software-development" } },
};

export default function Page() {
  return <CapabilityPage locale="en" content={capabilityContent.software} />;
}
