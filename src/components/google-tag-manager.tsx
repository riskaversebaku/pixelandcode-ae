"use client";

import { useEffect } from "react";
import { cmsSettings } from "@/lib/cms-settings";

const CONTAINER_ID =
  process.env.NEXT_PUBLIC_GTM_CONTAINER_ID ||
  cmsSettings.analytics.gtmContainerId;
const allowLocalhost =
  process.env.NEXT_PUBLIC_GTM_ALLOW_LOCALHOST === "true";

declare global {
  interface Window {
    dataLayer?: unknown[];
    __pixelCodeGtmLoaded?: boolean;
  }
}

export function GoogleTagManager() {
  useEffect(() => {
    const isProductionHost =
      window.location.hostname === "pixelandcode.ae" ||
      window.location.hostname === "www.pixelandcode.ae";
    if ((!isProductionHost && !allowLocalhost) || window.__pixelCodeGtmLoaded) {
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      "gtm.start": Date.now(),
      event: "gtm.js",
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${CONTAINER_ID}`;
    script.dataset.pixelCodeGtm = "true";
    document.head.appendChild(script);
    window.__pixelCodeGtmLoaded = true;
  }, []);

  return null;
}
