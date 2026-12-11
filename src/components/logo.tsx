import Link from "next/link";
import { localizedPath, ui, type Locale } from "@/lib/i18n";

export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link className="logo" href={localizedPath(locale)} aria-label={ui[locale].common.homeLabel}>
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
