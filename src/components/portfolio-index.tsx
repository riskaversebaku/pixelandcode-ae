"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { ProjectDemo } from "@/components/project-demo";
import { ProjectMedia } from "@/components/project-media";
import { WorkCard } from "@/components/work-card";
import { getLocalized, type Project } from "@/data/site-content";
import { localizedPath, type Locale } from "@/lib/i18n";

type Filter = "all" | "case-study" | "open-source";

export function PortfolioIndex({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const isAr = locale === "ar";
  const [filter, setFilter] = useState<Filter>("all");
  const [demoOpen, setDemoOpen] = useState(false);
  const featured = projects.find((project) => project.slug === "questerland-reservation-platform")!;
  const visible = filter === "all" ? projects : projects.filter((project) => project.kind === filter);

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("filter");
    if (value === "case-study" || value === "open-source") setFilter(value);
  }, []);

  function selectFilter(value: Filter) {
    setFilter(value);
    const url = new URL(window.location.href);
    if (value === "all") url.searchParams.delete("filter");
    else url.searchParams.set("filter", value);
    window.history.replaceState(null, "", url);
  }

  const filters: Array<{ value: Filter; label: string; count: number }> = [
    { value: "all", label: isAr ? "كل الأعمال" : "All work", count: projects.length },
    { value: "case-study", label: isAr ? "دراسات الحالة" : "Case studies", count: projects.filter((project) => project.kind === "case-study").length },
    { value: "open-source", label: isAr ? "مفتوح المصدر" : "Open source", count: projects.filter((project) => project.kind === "open-source").length },
  ];

  return (
    <>
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid lg:grid-cols-[1.05fr_.95fr]">
          <ProjectMedia project={featured} locale={locale} loading="eager" className="p-4 pb-0 sm:p-5 sm:pb-0" />
          <div className="flex flex-col justify-center p-6 sm:p-9">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{isAr ? "تجربة حجز مميزة" : "Featured booking experience"}</span>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-tight text-ink">
              <Link href={localizedPath(locale, `/portfolio/${featured.slug}`)} className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                {getLocalized(locale, featured.title)}
              </Link>
            </h2>
            <p className="mt-4 text-[16px] leading-7 text-muted">{isAr ? "جرّب العثور على موعد متاح واختيار الحجز دون مغادرة الصفحة." : "Find an available slot and preview a reservation without leaving this page."}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={() => setDemoOpen(true)} className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-accent px-5 text-sm font-bold text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                {isAr ? "جرّب حجز موعد" : "Try booking a slot"} <Icon name="arrow" />
              </button>
              {featured.externalUrl ? (
                <a href={featured.externalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-lg border border-line-strong px-5 text-sm font-semibold text-ink hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  {getLocalized(locale, featured.externalLabel ?? { ar: "زيارة الموقع المباشر", en: "Visit live site" })} ↗
                </a>
              ) : (
                <Link href={localizedPath(locale, `/portfolio/${featured.slug}`)} className="inline-flex min-h-12 items-center rounded-lg border border-line-strong px-5 text-sm font-semibold text-ink hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  {isAr ? "تفاصيل المشروع" : "Project details"}
                </Link>
              )}
            </div>
          </div>
        </div>
        {demoOpen && (
          <div className="border-t border-line p-4 sm:p-6">
            <ProjectDemo demoKey="booking" locale={locale} />
            <button type="button" onClick={() => setDemoOpen(false)} className="mt-3 min-h-11 text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              {isAr ? "إغلاق المعاينة" : "Close preview"}
            </button>
          </div>
        )}
      </section>

      <div className="my-10 flex flex-wrap items-center justify-between gap-5 border-b border-line pb-5">
        <div className="flex flex-wrap gap-2" role="group" aria-label={isAr ? "تصفية الأعمال" : "Filter work"}>
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={filter === item.value}
              onClick={() => selectFilter(item.value)}
              className={`min-h-11 rounded-lg border px-4 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${filter === item.value ? "border-accent bg-accent text-accent-ink" : "border-line-strong text-muted hover:border-accent hover:text-ink"}`}
            >
              {item.label} <span className="ms-1 opacity-60">{item.count}</span>
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">{new Intl.NumberFormat(isAr ? "ar-AE" : "en-GB").format(visible.length)} {isAr ? "مشاريع" : "projects"}</span>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visible.map((project) => (
          <WorkCard key={project.slug} locale={locale} project={project} />
        ))}
      </div>
    </>
  );
}
