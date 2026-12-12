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

export const metadata: Metadata = buildRootMetadata("en");

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={siteFont.variable}>
      <body suppressHydrationWarning>
        <DirectionProvider direction="ltr">
          <AnalyticsConsentProvider locale="en">
            <AnalyticsRuntime locale="en" />
            <JsonLd data={[getOrganizationSchema("en"), getWebsiteSchema("en")]} />
            <SiteHeader locale="en" />
            <main>{children}</main>
            <SiteFooter locale="en" />
          </AnalyticsConsentProvider>
        </DirectionProvider>
      </body>
    </html>
  );
}
