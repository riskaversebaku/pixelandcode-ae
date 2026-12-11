import type { Metadata, Viewport } from "next";
import { DirectionProvider } from "@base-ui/react/direction-provider";
import "@/app/globals.css";
import { GoogleAnalytics } from "@/components/google-analytics";
import { GoogleTagManager } from "@/components/google-tag-manager";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteFont } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PIXEL & CODE | AI Engineering & Custom Software Development",
    template: "%s | Pixel&Code",
  },
  description:
    "PIXEL & CODE develops AI-powered applications, custom software, enterprise frontend solutions and intelligent automation for international businesses.",
  alternates: {
    canonical: "/en",
    languages: { ar: "/", en: "/en" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_AE",
    siteName: "Pixel&Code",
    title: "PIXEL & CODE | AI Engineering & Custom Software Development",
    description: "Engineering intelligent digital experiences from Dubai and Prague.",
    images: [{ url: "/og-cover.svg", width: 1200, height: 630, alt: "Pixel & Code" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PIXEL & CODE | AI Engineering & Custom Software Development",
    description: "Engineering intelligent digital experiences from Dubai and Prague.",
    images: ["/og-cover.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={siteFont.variable}>
      <body>
        <GoogleTagManager />
        <GoogleAnalytics />
        <DirectionProvider direction="ltr">
          <SiteHeader locale="en" />
          <main>{children}</main>
          <SiteFooter locale="en" />
        </DirectionProvider>
      </body>
    </html>
  );
}
