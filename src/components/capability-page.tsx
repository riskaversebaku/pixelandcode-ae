import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import type { CapabilityPageContent } from "@/data/cms-pages";
import type { Locale } from "@/lib/i18n";
import { getPageStructuredData } from "@/lib/structured-data";

export function CapabilityPage({
  locale,
  content,
}: {
  locale: Locale;
  content: CapabilityPageContent;
}) {
  return (
    <>
      <JsonLd data={getPageStructuredData(content.seo, locale)} />
      <PageIntro
        eyebrow={content.intro.eyebrow[locale]}
        title={content.intro.title[locale]}
        copy={content.intro.copy[locale]}
      />
      <section className="border-y border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <p className="text-[10px] uppercase tracking-[.15em] text-accent">
            {content.capabilitiesSection.eyebrow[locale]}
          </p>
          <h2 className="mt-4 max-w-3xl text-[clamp(2rem,4vw,4rem)] font-semibold leading-tight text-ink">
            {content.capabilitiesSection.title[locale]}
          </h2>
          <div className="mt-10 grid border-t border-line md:grid-cols-2">
            {content.capabilities.map((item, index) => (
              <article
                key={item.title.en}
                className={`border-b border-line py-8 md:px-8 ${index % 2 === 0 ? "md:ps-0" : "md:border-s md:pe-0"}`}
              >
                <span className="text-[9px] uppercase tracking-[.14em] text-muted">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-ink">
                  {item.title[locale]}
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted">
                  {item.copy[locale]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[.15em] text-accent">
              {content.applicationsSection.eyebrow[locale]}
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-ink">
              {content.applicationsSection.title[locale]}
            </h2>
          </div>
          <div>
            <ul className="grid list-none gap-3 p-0 sm:grid-cols-2">
              {content.applications[locale].map((item) => (
                <li
                  key={item}
                  className="flex min-h-16 items-center gap-3 rounded-lg border border-line bg-raised px-4 text-sm text-ink"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-accent-ink">
                    <Icon name="check" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-s-2 border-accent ps-4 text-sm leading-7 text-muted">
              {content.note[locale]}
            </p>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
