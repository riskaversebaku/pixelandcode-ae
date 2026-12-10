import type { Metadata } from "next";
import { CapabilityPage, capabilityContent } from "@/components/capability-page";

export const metadata: Metadata = {
  title: "هندسة واجهات المؤسسات",
  description: "هندسة وتحديث React وNext.js وTypeScript وأنظمة التصميم والأداء والوصول والاختبار.",
  alternates: { canonical: "/enterprise-engineering", languages: { ar: "/enterprise-engineering", en: "/en/enterprise-engineering" } },
};

export default function Page() {
  return <CapabilityPage locale="ar" content={capabilityContent.enterprise} />;
}
