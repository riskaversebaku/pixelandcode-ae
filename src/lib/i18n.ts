import { cmsSettings } from "@/lib/cms-settings";

export type Locale = "ar" | "en";

export const localeConfig = {
  ar: {
    dir: "rtl" as const,
    htmlLang: "ar",
    home: "/",
    name: "العربية",
    alternate: "English",
  },
  en: {
    dir: "ltr" as const,
    htmlLang: "en",
    home: "/en",
    name: "English",
    alternate: "العربية",
  },
};

export function localizedPath(locale: Locale, path = "") {
  const normalized = path === "/" ? "" : path;
  return locale === "ar" ? normalized || "/" : `/en${normalized}`;
}

export function switchLocalePath(locale: Locale, pathname: string) {
  if (locale === "ar") return pathname === "/" ? "/en" : `/en${pathname}`;
  const stripped = pathname.replace(/^\/en/, "");
  return stripped || "/";
}

export const ui = cmsSettings.interfaceCopy;

export function formatDate(locale: Locale, isoDate: string) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}
