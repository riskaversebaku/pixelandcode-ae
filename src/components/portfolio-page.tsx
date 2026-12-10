import { PortfolioIndex } from "@/components/portfolio-index";
import { CtaBand } from "@/components/cta-band";
import { projects } from "@/data/site-content";
import type { Locale } from "@/lib/i18n";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const caseStudies = projects.filter((project) => project.kind === "case-study").length;
  const openSource = projects.filter((project) => project.kind === "open-source").length;

  return (
    <>
      <header className="bg-canvas py-16 sm:py-20">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] items-end gap-8 lg:grid-cols-[1.3fr_.7fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{isAr ? "الأعمال" : "Selected work"}</p>
            <h1 className="mt-4 max-w-[13ch] text-[clamp(3rem,7vw,6.4rem)] font-semibold leading-[1.02] text-ink">
              {isAr ? <>أعمال تنتقل من الفكرة إلى <span className="text-accent">الاستخدام.</span></> : <>Work that moves from idea to <span className="text-accent">use.</span></>}
            </h1>
          </div>
          <div className="border-s border-line ps-6">
            <p className="text-[17px] leading-8 text-muted">
              {isAr ? "افتح أي مشروع وجرّب المهمة الأساسية داخل الموقع—من الحجز وإدارة العقارات إلى المقارنة وتحليل البيانات." : "Open any project and try its core task inside this site—from booking and property operations to comparison and analysis."}
            </p>
            <dl className="mt-6 flex gap-6">
              <div><dt className="font-mono text-[9px] uppercase text-muted">{isAr ? "دراسات" : "Case studies"}</dt><dd className="mt-1 text-xl font-semibold text-ink">{new Intl.NumberFormat(isAr ? "ar-AE" : "en-GB").format(caseStudies)}</dd></div>
              <div><dt className="font-mono text-[9px] uppercase text-muted">{isAr ? "مفتوح المصدر" : "Open source"}</dt><dd className="mt-1 text-xl font-semibold text-ink">{new Intl.NumberFormat(isAr ? "ar-AE" : "en-GB").format(openSource)}</dd></div>
            </dl>
          </div>
        </div>
      </header>
      <section className="border-t border-line bg-canvas pb-20 sm:pb-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))] pt-10 sm:pt-14">
          <PortfolioIndex locale={locale} projects={projects} />
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
