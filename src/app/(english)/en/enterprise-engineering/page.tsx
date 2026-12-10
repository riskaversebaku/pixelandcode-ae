import type { Metadata } from "next";
import { CapabilityPage, capabilityContent } from "@/components/capability-page";

export const metadata: Metadata = {
  title: "Enterprise Frontend Engineering",
  description: "React, Next.js and TypeScript architecture, modernization, design systems, performance, accessibility and testing.",
  alternates: { canonical: "/en/enterprise-engineering", languages: { ar: "/enterprise-engineering", en: "/en/enterprise-engineering" } },
};

export default function Page() {
  return <CapabilityPage locale="en" content={capabilityContent.enterprise} />;
}
