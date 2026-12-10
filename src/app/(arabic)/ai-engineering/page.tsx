import type { Metadata } from "next";
import { CapabilityPage, capabilityContent } from "@/components/capability-page";

export const metadata: Metadata = {
  title: "هندسة الذكاء الاصطناعي والأتمتة الذكية",
  description: "وكلاء الذكاء الاصطناعي، RAG، تكامل نماذج اللغة، البحث الذكي، معالجة المستندات والتقييم والمراقبة.",
  alternates: { canonical: "/ai-engineering", languages: { ar: "/ai-engineering", en: "/en/ai-engineering" } },
};

export default function Page() {
  return <CapabilityPage locale="ar" content={capabilityContent.ai} />;
}
