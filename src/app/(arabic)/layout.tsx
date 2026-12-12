import type { Metadata, Viewport } from "next";
import { DirectionProvider } from "@base-ui/react/direction-provider";
import "@/app/globals.css";
import {
  AnalyticsConsentProvider,
} from "@/components/analytics-consent";
import { AnalyticsRuntime } from "@/components/analytics-runtime";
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
        <DirectionProvider direction="rtl">
          <AnalyticsConsentProvider locale="ar">
            <AnalyticsRuntime locale="ar" />
            <JsonLd data={[getOrganizationSchema("ar"), getWebsiteSchema("ar")]} />
            <SiteHeader locale="ar" />
            <main>{children}</main>
            <SiteFooter locale="ar" />
          </AnalyticsConsentProvider>
        </DirectionProvider>
      </body>
    </html>
  );
}
