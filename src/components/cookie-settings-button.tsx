"use client";

import { useAnalyticsConsent } from "@/components/analytics-consent";
import type { Locale } from "@/lib/i18n";

export function CookieSettingsButton({ locale }: { locale: Locale }) {
  const { openPreferences } = useAnalyticsConsent();
  return (
    <button
      type="button"
      onClick={openPreferences}
      className="text-start underline-offset-4 hover:text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {locale === "ar" ? "إعدادات ملفات تعريف الارتباط" : "Cookie settings"}
    </button>
  );
}
