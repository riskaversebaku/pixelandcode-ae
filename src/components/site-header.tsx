"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Logo } from "@/components/logo";
import { Icon } from "@/components/icons";
import { EMAIL } from "@/lib/site";
import { localizedPath, switchLocalePath, ui, type Locale } from "@/lib/i18n";

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const copy = ui[locale];
  const links = [
    { href: localizedPath(locale), label: copy.nav.home },
    { href: localizedPath(locale, "/services"), label: copy.nav.services },
    { href: localizedPath(locale, "/portfolio"), label: copy.nav.portfolio },
    { href: localizedPath(locale, "/articles"), label: copy.nav.articles },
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

  const nav = links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      aria-current={pathname === link.href ? "page" : undefined}
      className="relative min-h-11 rounded-md px-2 py-3 text-sm font-medium text-muted transition hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-[current=page]:text-ink aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-2 aria-[current=page]:after:bottom-1 aria-[current=page]:after:h-px aria-[current=page]:after:bg-accent"
    >
      {link.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] w-[min(1200px,calc(100%-40px))] items-center justify-between gap-6">
        <Logo locale={locale} />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {nav}
          <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            {copy.nav.contact}<Icon name="arrow" />
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href={alternatePath}
            onClick={switchLanguage}
            className="grid min-h-11 min-w-12 place-items-center rounded-lg border border-line px-3 text-xs font-bold text-ink transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            hrefLang={locale === "ar" ? "en" : "ar"}
          >
            {locale === "ar" ? "EN" : "العربية"}
          </Link>
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-line px-3 text-xs font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden">
              <span>{locale === "ar" ? "القائمة" : "Menu"}</span>
              <span aria-hidden="true" className="grid gap-1.5">
                <i className="block h-px w-5 bg-current" />
                <i className="block h-px w-5 bg-current" />
              </span>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0 lg:hidden" />
              <Dialog.Popup className="fixed inset-y-0 end-0 z-[51] flex w-[min(90vw,390px)] flex-col border-s border-line bg-surface p-6 text-ink shadow-2xl transition-transform duration-150 data-ending-style:translate-x-8 data-starting-style:translate-x-8 lg:hidden">
                <div className="flex items-center justify-between border-b border-line pb-5">
                  <Dialog.Title className="text-lg font-semibold">{locale === "ar" ? "القائمة" : "Menu"}</Dialog.Title>
                  <Dialog.Close className="grid size-11 place-items-center rounded-lg border border-line text-2xl leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" aria-label={locale === "ar" ? "إغلاق القائمة" : "Close menu"}>×</Dialog.Close>
                </div>
                <nav className="mt-4 flex flex-col" aria-label={locale === "ar" ? "قائمة الهاتف" : "Mobile navigation"}>
                  {links.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center justify-between border-b border-line text-base text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                      {link.label}<Icon name="arrow" />
                    </Link>
                  ))}
                  <a href={`mailto:${EMAIL}`} onClick={() => setMenuOpen(false)} className="mt-6 flex min-h-12 items-center justify-center rounded-lg bg-accent px-4 font-semibold text-accent-ink">{copy.nav.contact}</a>
                </nav>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
