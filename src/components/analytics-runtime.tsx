"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useAnalyticsConsent } from "@/components/analytics-consent";
import { cmsProjects } from "@/data/cms-projects";
import { cmsSettings } from "@/lib/cms-settings";
import {
  canTrack,
  destinationDomain,
  pushConsentSignals,
  resolveGtmId,
  sanitizePagePath,
  trackAnalyticsEvent,
} from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";

const gtmId = resolveGtmId(
  process.env.NEXT_PUBLIC_GTM_ID,
  cmsSettings.analytics.gtmContainerId,
);
const allowLocalhost =
  process.env.NEXT_PUBLIC_ANALYTICS_ALLOW_LOCALHOST === "true";

const serviceNames: Record<string, string> = {
  "/services": "Services",
  "/ai-engineering": "AI engineering",
  "/software-development": "Custom software development",
  "/enterprise-engineering": "Enterprise frontend engineering",
};

function normalizedPath(pathname: string) {
  const path = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  return path === "/" ? path : path.replace(/\/$/, "");
}

export function AnalyticsRuntime({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const { consent, loaded } = useAnalyticsConsent();
  const lastPageRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !loaded) return;
    pushConsentSignals(consent);

    if (!gtmId || !canTrack(consent) || window.__pixelCodeGtmLoaded) return;

    const isProductionHost =
      window.location.hostname === "pixelandcode.ae" ||
      window.location.hostname === "www.pixelandcode.ae";
    if (!isProductionHost && !allowLocalhost) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      "gtm.start": Date.now(),
      event: "gtm.js",
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    script.dataset.pixelCodeGtm = "true";
    document.head.appendChild(script);
    window.__pixelCodeGtmLoaded = true;
  }, [consent, loaded]);

  useEffect(() => {
    if (!loaded) return;
    if (!canTrack(consent)) {
      lastPageRef.current = null;
      return;
    }

    const path = sanitizePagePath(pathname);
    if (lastPageRef.current === path) return;
    lastPageRef.current = path;
    trackAnalyticsEvent(
      "page_view",
      {
        page_path: path,
        language: locale,
      },
      consent,
    );

    const route = normalizedPath(pathname);
    const serviceName = serviceNames[route];
    if (serviceName) {
      trackAnalyticsEvent(
        "service_view",
        {
          page_path: path,
          service_name: serviceName,
          language: locale,
        },
        consent,
      );
    }

    const projectSlug = route.match(/^\/portfolio\/([^/]+)\/?$/)?.[1];
    const project = projectSlug
      ? cmsProjects.find((item) => item.slug === projectSlug)
      : null;
    if (project) {
      trackAnalyticsEvent(
        "portfolio_view",
        {
          page_path: path,
          project_name: project.title.en,
          language: locale,
        },
        consent,
      );
    }
  }, [consent, loaded, locale, pathname]);

  useEffect(() => {
    if (!loaded || !canTrack(consent)) return;

    function handleClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const pagePath = sanitizePagePath(window.location.pathname);
      const base = {
        page_path: pagePath,
        language: locale,
      };

      if (link.dataset.analyticsLanguage) {
        trackAnalyticsEvent("language_change", {
          ...base,
          cta_location: link.dataset.analyticsLanguage,
        }, consent);
        return;
      }

      if (href.startsWith("mailto:")) {
        trackAnalyticsEvent("email_click", {
          ...base,
          cta_location: link.dataset.analyticsLocation || "email_link",
        }, consent);
        return;
      }

      if (href.startsWith("tel:")) {
        trackAnalyticsEvent("phone_click", {
          ...base,
          cta_location: link.dataset.analyticsLocation || "phone_link",
        }, consent);
        return;
      }

      const domain = destinationDomain(href);
      if (domain === "wa.me" || domain.endsWith("whatsapp.com")) {
        trackAnalyticsEvent("whatsapp_click", {
          ...base,
          destination_domain: domain,
        }, consent);
        return;
      }

      if (domain.endsWith("linkedin.com")) {
        trackAnalyticsEvent("linkedin_click", {
          ...base,
          destination_domain: domain,
          cta_location: link.dataset.analyticsLocation || "linkedin_link",
        }, consent);
        return;
      }

      if (link.dataset.analyticsConsultation) {
        trackAnalyticsEvent("consultation_click", {
          ...base,
          cta_location: link.dataset.analyticsConsultation,
        }, consent);
        return;
      }

      if (link.dataset.analyticsCta) {
        trackAnalyticsEvent("cta_click", {
          ...base,
          cta_location: link.dataset.analyticsCta,
        }, consent);
        return;
      }

      if (domain && domain !== window.location.hostname.replace(/^www\./, "")) {
        trackAnalyticsEvent("outbound_click", {
          ...base,
          destination_domain: domain,
        }, consent);
      }
    }

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [consent, loaded, locale]);

  return null;
}
