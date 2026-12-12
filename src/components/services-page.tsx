import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { cmsPages } from "@/data/cms-pages";
import { cmsServices as services } from "@/data/cms-services";
import { localizedPath, type Locale } from "@/lib/i18n";
import {
  getPageStructuredData,
  getServiceListSchema,
} from "@/lib/structured-data";

export function ServicesPage({ locale }: { locale: Locale }) {
  const content = cmsPages.services;

  return (
    <>
      <JsonLd
        data={[
          ...getPageStructuredData(content.seo, locale),
          getServiceListSchema(locale),
        ]}
      />
      <PageIntro
        eyebrow={content.intro.eyebrow[locale]}
        title={<>{content.intro.title[locale]} <span>{content.intro.titleAccent[locale]}</span></>}
        copy={content.intro.copy[locale]}
      />
      <section className="page-section light-page-section">
        <div className="shell">
          <div className="services-detail-grid">
            {services.map((service) => (
              <article className="service-detail-row" id={service.id} key={service.id}>
                <span className="service-detail-number">{service.number}</span>
                <div>
                  <span className="service-eyebrow">{service.eyebrow[locale]}</span>
                  <h2>{service.title[locale]}</h2>
                </div>
                <div className="service-detail-copy">
                  <p>{service.description[locale]}</p>
                  <ul>
                    {service.deliverables[locale].map((item) => (
                      <li key={item}><Icon name="check" />{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <div className="button-group" style={{ marginTop: 50, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link
              className="button button-primary"
              href={localizedPath(locale, "/contact")}
              data-analytics-cta="services_page"
            >
              {content.ctaLabel[locale]}<Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-canvas py-16 sm:py-20">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <p className="text-[10px] uppercase tracking-[.15em] text-accent">{content.expertise.eyebrow[locale]}</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-ink">{content.expertise.title[locale]}</h2>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {content.expertise.disciplines.map((discipline) => (
              <Link key={discipline.href} href={localizedPath(locale, discipline.href)} className="flex min-h-20 items-center justify-between rounded-lg border border-line bg-raised px-5 text-sm font-semibold text-ink hover:border-accent hover:text-accent">
                {discipline.label[locale]}<Icon name="arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
