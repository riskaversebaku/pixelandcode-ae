import type { Metadata } from "next";
import { CapabilityPage, capabilityContent } from "@/components/capability-page";

export const metadata: Metadata = {
  title: "تطوير البرمجيات المخصصة",
  description: "تطبيقات مؤسسية ومنصات SaaS وبوابات عملاء وأدوات داخلية وواجهات API وتكاملات.",
  alternates: { canonical: "/software-development", languages: { ar: "/software-development", en: "/en/software-development" } },
};

export default function Page() {
  return <CapabilityPage locale="ar" content={capabilityContent.software} />;
}
