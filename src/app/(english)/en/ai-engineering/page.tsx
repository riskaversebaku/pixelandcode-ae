import type { Metadata } from "next";
import { CapabilityPage, capabilityContent } from "@/components/capability-page";

export const metadata: Metadata = {
  title: "AI Engineering and Intelligent Automation",
  description: "AI agents, RAG, LLM integrations, intelligent search, document workflows, evaluation and observability.",
  alternates: { canonical: "/en/ai-engineering", languages: { ar: "/ai-engineering", en: "/en/ai-engineering" } },
};

export default function Page() {
  return <CapabilityPage locale="en" content={capabilityContent.ai} />;
}
