import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link className="logo" href={locale === "ar" ? "/" : "/en"} aria-label="Pixel & Code home">
      <span className="logo-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="logo-type">
        Pixel<span>&amp;</span>Code
      </span>
    </Link>
  );
}
