"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { Icon } from "@/components/icons";
import { EMAIL } from "@/lib/site";
import { localizedPath, switchLocalePath, ui, type Locale } from "@/lib/i18n";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const copy = ui[locale];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = [
    { href: localizedPath(locale), label: copy.nav.home },
    { href: localizedPath(locale, "/services"), label: copy.nav.services },
    { href: localizedPath(locale, "/portfolio"), label: copy.nav.portfolio },
    { href: localizedPath(locale, "/articles"), label: copy.nav.articles },
  ];

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Logo locale={locale} />
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Primary navigation">
          {links.map((link) => (
            <Link
              className={pathname === link.href ? "is-active" : undefined}
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
          <a className="nav-contact" href={`mailto:${EMAIL}`}>
            {copy.nav.contact}
            <Icon name="arrow" />
          </a>
        </nav>
        <div className="header-actions">
          <Link className="language-switch" href={switchLocalePath(locale, pathname)}>
            {locale === "ar" ? "EN" : "العربية"}
          </Link>
          <button
            className="menu-button"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
