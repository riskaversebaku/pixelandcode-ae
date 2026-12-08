import type { Metadata } from "next";
import { ServicesPage } from "@/components/services-page";

export const metadata: Metadata = {
  title: "خدمات هندسة البرمجيات",
  description: "تطوير وكلاء الذكاء الاصطناعي، المنتجات الرقمية، منصات SaaS، التكاملات، الواجهات والاختبار والإطلاق.",
  alternates: {
    canonical: "/services",
    languages: { ar: "/services", en: "/en/services" },
  },
};

export default function Page() {
  return <ServicesPage locale="ar" />;
}
