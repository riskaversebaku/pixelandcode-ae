import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { cmsPages } from "@/data/cms-pages";
import { LINKEDIN } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import { getPageStructuredData } from "@/lib/structured-data";

export function AboutPage({ locale }: { locale: Locale }) {
  const content = cmsPages.about;

  return (
    <>
      <JsonLd data={getPageStructuredData(content.seo, locale)} />
      <PageIntro
        eyebrow={content.intro.eyebrow[locale]}
        title={content.intro.title[locale]}
        copy={content.intro.copy[locale]}
      />
      <section className="border-y border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[10px] uppercase tracking-[.15em] text-accent">{content.belief.eyebrow[locale]}</p>
            <h2 className="mt-4 text-[clamp(2.3rem,5vw,4.8rem)] font-semibold leading-tight text-ink">
              {content.belief.title[locale]}
            </h2>
          </div>
          <p className="text-[18px] leading-9 text-muted">
            {content.belief.copy[locale]}
          </p>
        </div>
      </section>
      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="grid border-t border-line sm:grid-cols-2">
            {content.principles.map((principle, index) => (
              <article key={principle.title.en} className={`border-b border-line py-8 sm:px-8 ${index % 2 === 0 ? "sm:ps-0" : "sm:border-s sm:pe-0"}`}>
                <span className="text-[9px] text-accent">0{index + 1}</span>
                <h3 className="mt-5 text-xl font-semibold text-ink">{principle.title[locale]}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{principle.copy[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] items-center gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <img src={content.founder.image} alt={content.founder.imageAlt[locale]} className="mx-auto aspect-[4/5] w-full max-w-sm rounded-xl border border-line object-cover object-[center_32%]" />
          <div>
            <p className="text-[10px] uppercase tracking-[.15em] text-accent">{content.founder.eyebrow[locale]}</p>
            <h2 className="mt-4 text-4xl font-semibold text-ink">{content.founder.name}</h2>
            <p className="mt-2 text-xs uppercase tracking-[.1em] text-muted">{content.founder.role[locale]}</p>
            <p className="mt-6 max-w-2xl text-[17px] leading-8 text-muted">
              {content.founder.bio[locale]}
            </p>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink hover:border-accent hover:text-accent">
              {content.founder.linkLabel[locale]} ↗
            </a>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
