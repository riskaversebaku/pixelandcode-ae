import type { Metadata, Viewport } from "next";
import { DirectionProvider } from "@base-ui/react/direction-provider";
import "@/app/globals.css";
import { GoogleAnalytics } from "@/components/google-analytics";
import { GoogleTagManager } from "@/components/google-tag-manager";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteFont } from "@/lib/fonts";
import { EMAIL, GITHUB, LINKEDIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pixel&Code — هندسة برمجيات وذكاء اصطناعي",
    template: "%s | Pixel&Code",
  },
  description:
    "استوديو هندسة برمجيات دولي يبني وكلاء ذكاء اصطناعي ومنتجات رقمية وأنظمة مؤسسية موثوقة.",
  alternates: {
    canonical: "/",
    languages: { ar: "/", en: "/en" },
  },
  openGraph: {
    type: "website",
    locale: "ar_AE",
    alternateLocale: "en_US",
    siteName: "Pixel&Code",
    title: "Pixel&Code — هندسة برمجيات وذكاء اصطناعي",
    description: "نبني برمجيات ذكية وموثوقة للفرق الدولية.",
    images: [{ url: "/og-cover.svg", width: 1200, height: 630, alt: "Pixel & Code" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixel&Code — هندسة برمجيات وذكاء اصطناعي",
    description: "نبني برمجيات ذكية وموثوقة للفرق الدولية.",
    images: ["/og-cover.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Pixel & Code",
  url: SITE_URL,
  email: EMAIL,
  sameAs: [LINKEDIN, GITHUB],
  areaServed: "Worldwide",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  founder: {
    "@type": "Person",
    name: "Habib Mammadov",
  },
};

export default function ArabicRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={siteFont.variable}>
      <body>
        <GoogleTagManager />
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <DirectionProvider direction="rtl">
          <SiteHeader locale="ar" />
          <main>{children}</main>
          <SiteFooter locale="ar" />
        </DirectionProvider>
      </body>
    </html>
  );
}
