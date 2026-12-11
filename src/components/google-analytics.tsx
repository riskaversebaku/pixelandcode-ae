"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { cmsSettings } from "@/lib/cms-settings";

type GtagFunction = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFunction;
    __pixelCodeAnalyticsLoaded?: boolean;
  }
}

const measurementId =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
  cmsSettings.analytics.gaMeasurementId;
const allowLocalhost =
  process.env.NEXT_PUBLIC_GA_ALLOW_LOCALHOST === "true";

export function GoogleAnalytics() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    const isProductionHost =
      window.location.hostname === "pixelandcode.ae" ||
      window.location.hostname === "www.pixelandcode.ae";
    if (!isProductionHost && !allowLocalhost) {
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      ((...args: unknown[]) => {
        window.dataLayer?.push(args);
      });

    if (!window.__pixelCodeAnalyticsLoaded) {
      window.gtag("consent", "default", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "granted",
      });
      window.gtag("js", new Date());
      window.gtag("config", measurementId, {
        send_page_view: true,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });

      const script = document.createElement("script");
      script.id = "pixelandcode-ga4";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);
      window.__pixelCodeAnalyticsLoaded = true;
    }
  }, []);

  useEffect(() => {
    if (!window.gtag) return;

    const currentPath = `${window.location.pathname}${window.location.search}`;
    if (previousPath.current === null) {
      previousPath.current = currentPath;
      return;
    }

    if (previousPath.current !== currentPath) {
      previousPath.current = currentPath;
      window.gtag("event", "page_view", {
        page_location: window.location.href,
        page_path: currentPath,
        page_title: document.title,
      });
    }
  }, [pathname]);

  useEffect(() => {
    if (!window.gtag) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>('a[href^="mailto:"]');
      if (!link) return;

      window.gtag?.("event", "contact_email_click", {
        page_location: window.location.href,
        page_title: document.title,
      });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
