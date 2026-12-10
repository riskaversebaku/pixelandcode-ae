"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

const points = [
  [18, 34], [32, 71], [54, 40], [74, 23], [92, 61], [111, 35], [135, 70],
  [158, 46], [177, 27], [203, 59], [228, 38], [249, 73], [274, 44], [296, 22],
  [322, 62], [344, 37], [365, 69], [391, 28], [416, 54], [442, 76], [470, 39],
  [496, 64], [522, 30], [548, 52],
] as const;

export function PixelField({ locale }: { locale: Locale }) {
  const [enabled, setEnabled] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);
  const [inView, setInView] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(true);
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const preference = window.localStorage.getItem("pixel-motion");
    setCanAnimate(!reduced);
    setEnabled(!reduced && preference !== "paused");

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    if (fieldRef.current) observer.observe(fieldRef.current);
    const onVisibilityChange = () => setDocumentVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  function toggle() {
    setEnabled((current) => {
      const next = !current;
      window.localStorage.setItem("pixel-motion", next ? "playing" : "paused");
      return next;
    });
  }

  return (
    <div ref={fieldRef} className={`pixel-field pointer-events-none relative h-40 w-full overflow-hidden rounded-xl border border-line bg-[#111411] md:absolute md:inset-0 md:h-auto md:rounded-none md:border-0 md:bg-transparent ${enabled && inView && documentVisible ? "is-running" : ""}`}>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 600 420"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <g className="pixel-grid">
          {points.map(([x, y], index) => (
            <rect
              key={`${x}-${y}`}
              className={`pixel-pixel pixel-pixel-${index % 3}`}
              x={x}
              y={y}
              width={index % 5 === 0 ? 3.5 : 2.5}
              height={index % 5 === 0 ? 3.5 : 2.5}
              style={{ animationDelay: `${-index * 0.19}s` }}
            />
          ))}
        </g>
        <g className="pixel-glyph pixel-glyph-one">
          <text x="35" y="145">{"{ }"}</text>
        </g>
        <g className="pixel-glyph pixel-glyph-two">
          <text x="462" y="205">{"=>"}</text>
        </g>
        <g className="pixel-glyph pixel-glyph-three">
          <text x="315" y="335">{"</>"}</text>
        </g>
        <path className="pixel-path" d="M40 70 H120 V116 H200 V162 H300 V208 H438" />
      </svg>
      {canAnimate && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={enabled}
          className="pointer-events-auto absolute end-3 top-3 z-10 rounded-md border border-line-strong bg-canvas/85 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-muted backdrop-blur hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {locale === "ar"
            ? enabled ? "إيقاف حركة الخلفية" : "تشغيل حركة الخلفية"
            : enabled ? "Pause background motion" : "Resume background motion"}
        </button>
      )}
    </div>
  );
}
