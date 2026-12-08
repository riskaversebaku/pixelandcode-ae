import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { PageIntro } from "@/components/page-intro";
import { services } from "@/data/site-content";
import { EMAIL } from "@/lib/site";
import { localizedPath, type Locale } from "@/lib/i18n";

export function ServicesPage({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";

  return (
    <>
      <PageIntro
        eyebrow={isAr ? "الخدمات" : "Services"}
        title={
          isAr ? (
            <>هندسة برمجيات مرتبطة <span>بالنتيجة.</span></>
          ) : (
            <>Software engineering tied to <span>the outcome.</span></>
          )
        }
        copy={
          isAr
            ? "نغطي المسار الكامل من تحديد المشكلة وهندسة الحل إلى البناء والتكامل والاختبار والإطلاق. كل خدمة تقودها خبرة مباشرة، لا طبقات إدارة."
            : "We cover the path from problem definition and solution architecture through implementation, integration, testing and launch. Every service is senior-led."
        }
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
            <a className="button button-primary" href={`mailto:${EMAIL}`}>
              {isAr ? "ناقش مشروعك" : "Discuss a project"}<Icon name="arrow" />
            </a>
            <Link className="button button-ghost" href={localizedPath(locale, "/portfolio")}>
              {isAr ? "استعرض الأعمال" : "Explore our work"}
            </Link>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
