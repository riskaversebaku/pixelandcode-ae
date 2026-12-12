"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Logo } from "@/components/logo";
import { Icon } from "@/components/icons";
import { PixelField } from "@/components/pixel-field";
import { localizedPath, switchLocalePath, ui, type Locale } from "@/lib/i18n";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const copy = ui[locale];
  const links = [
    { href: localizedPath(locale), label: copy.nav.home },
    { href: localizedPath(locale, "/portfolio"), label: copy.nav.portfolio },
    { href: localizedPath(locale, "/services"), label: copy.nav.services },
    { href: localizedPath(locale, "/articles"), label: copy.nav.articles },
    { href: localizedPath(locale, "/about"), label: copy.nav.about },
  ];
  const alternatePath = switchLocalePath(locale, pathname);

  useEffect(() => setMenuOpen(false), [pathname]);

  function switchLanguage(event: React.MouseEvent<HTMLAnchorElement>) {
    const suffix = `${window.location.search}${window.location.hash}`;
    const currentTarget = switchLocalePath(locale, window.location.pathname);
    if (currentTarget !== alternatePath || suffix) {
      event.preventDefault();
      window.location.assign(`${currentTarget}${suffix}`);
    }
  }

  return (
    <header className="site-header-sticky border-b border-line bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] w-[min(1200px,calc(100%-40px))] items-center justify-between gap-6">
        <Logo locale={locale} />
        <nav className="ms-auto hidden items-center lg:flex" aria-label={copy.menu.siteNavigation}>
          <Link href={localizedPath(locale, "/contact")} data-analytics-cta="header_contact" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            {copy.nav.contact}<Icon name="arrow" />
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={alternatePath}
            onClick={switchLanguage}
            className="grid min-h-11 min-w-12 place-items-center rounded-lg border border-line px-3 text-xs font-bold text-ink transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            hrefLang={locale === "ar" ? "en" : "ar"}
            data-analytics-language="header"
          >
            {copy.common.languageShort}
          </Link>
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-3 text-xs font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              <span className="sr-only">{copy.menu.open}</span>
              <span aria-hidden="true" className="grid gap-1.5">
                <i className="block h-px w-5 bg-current" />
                <i className="block h-px w-5 bg-current" />
              </span>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="fixed inset-0 z-[70] bg-transparent" />
              <Dialog.Popup className="menu-dialog fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-canvas text-ink">
                <PixelField variant="drawer" />
                <div className="relative z-10 mx-auto flex min-h-svh w-[min(1440px,calc(100%-40px))] flex-col pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:pt-6">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <Logo locale={locale} />
                  <Dialog.Close className="inline-flex min-h-12 items-center gap-3 rounded-full border border-accent bg-accent px-5 text-sm font-bold text-accent-ink shadow-[0_8px_30px_rgba(255,59,48,.28)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink" aria-label={copy.menu.close}>
                    {copy.menu.close} <span className="text-xl leading-none" aria-hidden="true">×</span>
                  </Dialog.Close>
                </div>
                <Dialog.Title className="mt-10 text-[10px] uppercase tracking-[0.16em] text-accent sm:mt-14">
                  {copy.menu.navigation}
                </Dialog.Title>
                <nav className="mt-4 flex flex-1 flex-col justify-center" aria-label={copy.menu.siteNavigation}>
                  {links.map((link, index) => (
                    <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="menu-link group flex items-center justify-between border-b border-line py-2.5 text-[clamp(2.15rem,min(6.2vw,6.5vh),6rem)] font-semibold leading-none text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent sm:py-3">
                      <span className="flex items-start gap-4 sm:gap-8"><small className="mt-2 text-[10px] font-medium text-accent sm:mt-5">0{index + 1}</small>{link.label}</span>
                      <span className="translate-x-0 text-[.4em] text-muted transition-transform duration-300 group-hover:-translate-x-2 rtl:group-hover:translate-x-2"><Icon name="arrow" /></span>
                    </Link>
                  ))}
                </nav>
                <div className="menu-contact flex shrink-0 flex-col items-start justify-between gap-4 border-t border-line pt-4 sm:flex-row sm:items-center sm:gap-5 sm:pt-5">
                  <p className="m-0 max-w-lg text-sm text-muted">{copy.menu.contactPrompt}</p>
                  <Link href={localizedPath(locale, "/contact")} onClick={() => setMenuOpen(false)} data-analytics-cta="menu_contact" className="inline-flex min-h-14 items-center gap-3 rounded-full bg-accent px-7 font-semibold text-accent-ink">
                    {copy.nav.contact}<Icon name="arrow" />
                  </Link>
                </div>
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
