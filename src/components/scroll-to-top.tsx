"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/icons";
import { ui, type Locale } from "@/lib/i18n";

export function ScrollToTop({ locale }: { locale: Locale }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY > 600);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  function scrollToTop() {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`fixed bottom-5 end-5 z-40 grid size-12 place-items-center rounded-full border border-line-strong bg-canvas/90 text-ink shadow-[0_10px_35px_rgba(0,0,0,.35)] backdrop-blur-xl transition duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:bottom-7 sm:end-7 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
      aria-label={ui[locale].common.backToTop}
    >
      <Icon name="arrow-up" />
    </button>
  );
}
