import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link className="logo" href={locale === "ar" ? "/" : "/en"} aria-label="Pixel & Code home">
      <span className="logo-type">
        Pixel<span>&amp;</span>Code
      </span>
      <span className="logo-code-mark" aria-hidden="true">
        <b>&lt;</b>
        <span className="logo-pixels"><i /><i /><i /><i /></span>
        <b>/&gt;</b>
      </span>
    </Link>
  );
}
