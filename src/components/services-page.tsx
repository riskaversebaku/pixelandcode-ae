import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { PageIntro } from "@/components/page-intro";
import { services } from "@/data/site-content";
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
            <Link className="button button-primary" href={localizedPath(locale, "/contact")}>
              {isAr ? "ناقش مشروعك" : "Discuss a project"}<Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-canvas py-16 sm:py-20">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <p className="text-[10px] uppercase tracking-[.15em] text-accent">{isAr ? "خبرات متخصصة" : "Specialist expertise"}</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-ink">{isAr ? "استكشف مجالات الهندسة الرئيسية بالتفصيل." : "Explore our core engineering disciplines in detail."}</h2>
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {[
              ["/ai-engineering", isAr ? "هندسة الذكاء الاصطناعي" : "AI Engineering"],
              ["/software-development", isAr ? "تطوير البرمجيات" : "Software Development"],
              ["/enterprise-engineering", isAr ? "هندسة المؤسسات" : "Enterprise Engineering"],
            ].map(([href, label]) => (
              <Link key={href} href={localizedPath(locale, href)} className="flex min-h-20 items-center justify-between rounded-lg border border-line bg-raised px-5 text-sm font-semibold text-ink hover:border-accent hover:text-accent">
                {label}<Icon name="arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
