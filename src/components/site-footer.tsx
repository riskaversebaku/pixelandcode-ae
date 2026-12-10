"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/site";
import { localizedPath, switchLocalePath, ui, type Locale } from "@/lib/i18n";

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = ui[locale];
  const pathname = usePathname();
  const alternatePath = switchLocalePath(locale, pathname);

  function switchLanguage(event: React.MouseEvent<HTMLAnchorElement>) {
    const suffix = `${window.location.search}${window.location.hash}`;
    if (suffix) {
      event.preventDefault();
      window.location.assign(`${alternatePath}${suffix}`);
    }
  }

  return (
    <footer className="site-footer">
      <div className="footer-orbit" aria-hidden="true" />
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Logo locale={locale} />
          <p>{copy.footer.line}</p>
          <a href={`mailto:${EMAIL}`} className="footer-mail">
            {EMAIL}
          </a>
        </div>
        <div className="footer-column">
          <span className="footer-label">{copy.footer.company}</span>
          <Link href={localizedPath(locale, "/portfolio")}>{copy.nav.portfolio}</Link>
          <Link href={localizedPath(locale, "/services")}>{copy.nav.services}</Link>
          <Link href={localizedPath(locale, "/articles")}>{copy.nav.articles}</Link>
          <Link href={localizedPath(locale, "/about")}>{copy.nav.about}</Link>
          <Link href={localizedPath(locale, "/contact")}>{copy.nav.contact}</Link>
          <Link href={alternatePath} onClick={switchLanguage}>{locale === "ar" ? "English" : "العربية"}</Link>
        </div>
        <div className="footer-column">
          <span className="footer-label">{copy.footer.social}</span>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href={GITHUB} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={`mailto:${EMAIL}`}>Email ↗</a>
        </div>
        <div className="footer-location">
          <span className="status-dot" />
          <span>{locale === "ar" ? "دبي، الإمارات العربية المتحدة" : "Dubai, United Arab Emirates"}</span>
          <span>{locale === "ar" ? "نعمل مع فرق حول العالم" : "Working with teams worldwide"}</span>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Pixel&amp;Code. {copy.footer.rights}</span>
        <span>{copy.footer.built}</span>
      </div>
    </footer>
  );
}
