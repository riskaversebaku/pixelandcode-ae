import { PixelField } from "@/components/pixel-field";
import { SelectedWork } from "@/components/selected-work";
import { CtaBand } from "@/components/cta-band";
import type { Locale } from "@/lib/i18n";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";

  return (
    <>
      <header className="motion-hero pb-16 pt-16 sm:pb-20 sm:pt-24">
        <PixelField />
        <div className="mx-auto grid w-[min(1440px,calc(100%-40px))] items-end gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-accent">{isAr ? "الأعمال" : "Selected work"}</p>
            <h1 className="mt-5 max-w-[12ch] text-[clamp(3.2rem,7.5vw,7.8rem)] font-semibold leading-[.98] text-ink">
              {isAr ? "أنظمة رقمية مصممة للعمل الحقيقي." : "Digital systems designed for real work."}
            </h1>
          </div>
          <div className="border-s border-line ps-6 lg:pb-2">
            <p className="text-[17px] leading-8 text-muted">
              {isAr
                ? "دراسات حالة تشرح المشكلة، ونطاق المساهمة، والقرارات التقنية، ودور الذكاء الاصطناعي بوضوح—من دون صور زخرفية."
                : "Case studies explaining the problem, contribution, engineering decisions and role of AI clearly—without decorative imagery."}
            </p>
            <dl className="mt-7 flex gap-8">
              <div><dt className="text-[9px] uppercase tracking-[.12em] text-muted">{isAr ? "دراسات مختارة" : "Selected studies"}</dt><dd className="mt-2 text-2xl font-semibold text-ink">03</dd></div>
              <div><dt className="text-[9px] uppercase tracking-[.12em] text-muted">{isAr ? "التغطية" : "Coverage"}</dt><dd className="mt-2 text-sm font-semibold text-ink">{isAr ? "منتج · تقنية · ذكاء اصطناعي" : "Product · Tech · AI"}</dd></div>
            </dl>
          </div>
        </div>
      </header>
      <SelectedWork locale={locale} showIntro={false} />
      <CtaBand locale={locale} />
    </>
  );
}
