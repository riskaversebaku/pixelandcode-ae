import type { Metadata } from "next";
import { PortfolioPage } from "@/components/portfolio-page";

export const metadata: Metadata = {
  title: "Work and projects",
  description: "Pixel&Code projects and contributions across digital products, AI and enterprise platforms.",
  alternates: {
    canonical: "/en/portfolio",
    languages: { ar: "/portfolio", en: "/en/portfolio" },
  },
};

export default function Page() {
  return <PortfolioPage locale="en" />;
}
