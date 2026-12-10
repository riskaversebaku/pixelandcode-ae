import type { Metadata, Viewport } from "next";
import { DirectionProvider } from "@base-ui/react/direction-provider";
import "@/app/globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { manrope, notoKufiArabic } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pixel&Code — AI & Software Engineering",
    template: "%s | Pixel&Code",
  },
  description:
    "An international software engineering studio building reliable AI agents, digital products and enterprise platforms.",
  alternates: {
    canonical: "/en",
    languages: { ar: "/", en: "/en" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_AE",
    siteName: "Pixel&Code",
    title: "Pixel&Code — AI & Software Engineering",
    description: "Intelligent software. Built to be trusted.",
    images: [{ url: "/og-cover.svg", width: 1200, height: 630, alt: "Pixel & Code" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixel&Code — AI & Software Engineering",
    description: "Intelligent software. Built to be trusted.",
    images: ["/og-cover.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#080b14",
  colorScheme: "dark",
};

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body className={`${manrope.variable} ${notoKufiArabic.variable}`}>
        <DirectionProvider direction="ltr">
          <SiteHeader locale="en" />
          <main>{children}</main>
          <SiteFooter locale="en" />
        </DirectionProvider>
      </body>
    </html>
  );
}
