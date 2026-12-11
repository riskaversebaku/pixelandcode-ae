"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme: "dark" | "light" | "auto";
      language: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => string;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function TurnstileWidget({
  locale,
  onToken,
  onError,
}: {
  locale: Locale;
  onToken: (token: string) => void;
  onError: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const siteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
    "0x4AAAAAAGq_LgSTxkZitBpc";

  useEffect(() => {
    if (!siteKey || !containerRef.current) return;
    let cancelled = false;

    function renderWidget() {
      if (
        cancelled ||
        !siteKey ||
        !containerRef.current ||
        !window.turnstile ||
        widgetIdRef.current
      ) {
        return;
      }

      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: "dark",
        language: locale,
        callback: onToken,
        "expired-callback": () => onToken(""),
        "error-callback": onError,
      });
    }

    const existingScript = document.getElementById(
      "cloudflare-turnstile",
    ) as HTMLScriptElement | null;
    if (existingScript) {
      existingScript.addEventListener("load", renderWidget, { once: true });
      renderWidget();
    } else {
      const script = document.createElement("script");
      script.id = "cloudflare-turnstile";
      script.async = true;
      script.defer = true;
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.addEventListener("load", renderWidget, { once: true });
      document.head.appendChild(script);
    }

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [locale, onError, onToken, siteKey]);

  if (!siteKey) return null;

  return (
    <div
      ref={containerRef}
      className="min-h-[65px]"
      aria-label={
        locale === "ar"
          ? "التحقق من أنك لست روبوتاً"
          : "Spam protection verification"
      }
    />
  );
}
