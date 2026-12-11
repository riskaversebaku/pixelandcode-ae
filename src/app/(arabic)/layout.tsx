import type { Metadata, Viewport } from "next";
import { DirectionProvider } from "@base-ui/react/direction-provider";
import "@/app/globals.css";
import { GoogleAnalytics } from "@/components/google-analytics";
import { GoogleTagManager } from "@/components/google-tag-manager";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteFont } from "@/lib/fonts";
import { buildRootMetadata } from "@/lib/seo";
import {
  getOrganizationSchema,
  getWebsiteSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = buildRootMetadata("ar");

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};

export default function ArabicRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={siteFont.variable}>
      <body suppressHydrationWarning>
        <GoogleTagManager />
        <GoogleAnalytics />
        <JsonLd data={[getOrganizationSchema("ar"), getWebsiteSchema("ar")]} />
        <DirectionProvider direction="rtl">
          <SiteHeader locale="ar" />
          <main>{children}</main>
          <SiteFooter locale="ar" />
        </DirectionProvider>
      </body>
    </html>
  );
}
