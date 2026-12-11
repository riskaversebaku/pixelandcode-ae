import { PixelField } from "@/components/pixel-field";
import { SelectedWork } from "@/components/selected-work";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { cmsPages } from "@/data/cms-pages";
import type { Locale } from "@/lib/i18n";
import { getPageStructuredData } from "@/lib/structured-data";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const content = cmsPages.portfolio;

  return (
    <>
      <JsonLd data={getPageStructuredData(content.seo, locale)} />
      <header className="motion-hero pb-16 pt-16 sm:pb-20 sm:pt-24">
        <PixelField />
        <div className="mx-auto grid w-[min(1440px,calc(100%-40px))] items-end gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-accent">{content.hero.eyebrow[locale]}</p>
            <h1 className="mt-5 max-w-[12ch] text-[clamp(3.2rem,7.5vw,7.8rem)] font-semibold leading-[.98] text-ink">
              {content.hero.title[locale]}
            </h1>
          </div>
          <div className="border-s border-line ps-6 lg:pb-2">
            <p className="text-[17px] leading-8 text-muted">
              {content.hero.copy[locale]}
            </p>
            <dl className="mt-7 flex gap-8">
              {content.hero.stats.map((stat) => (
                <div key={stat.label.en}>
                  <dt className="text-[9px] uppercase tracking-[.12em] text-muted">{stat.label[locale]}</dt>
                  <dd className="mt-2 text-sm font-semibold text-ink">{stat.value || stat.detail[locale]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>
      <SelectedWork locale={locale} showIntro={false} />
      <CtaBand locale={locale} />
    </>
  );
}
