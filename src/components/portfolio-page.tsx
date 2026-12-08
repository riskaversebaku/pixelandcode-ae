import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import { PortfolioIndex } from "@/components/portfolio-index";
import { projects } from "@/data/site-content";
import type { Locale } from "@/lib/i18n";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";

  return (
    <>
      <PageIntro
        eyebrow={isAr ? "الأعمال" : "Selected work"}
        title={
          isAr ? (
            <>أعمال تبني <span>النتيجة.</span></>
          ) : (
            <>Work that ships <span>the outcome.</span></>
          )
        }
        copy={
          isAr
            ? "مشاريع ومساهمات في التجارة الإلكترونية والحجوزات والعقارات والسيارات والتأمين والرعاية الصحية والمنصات المؤسسية، إضافة إلى مشاريع مفتوحة المصدر."
            : "Projects and contributions across commerce, reservations, real estate, automotive, insurance, healthcare and enterprise platforms, alongside selected open-source work."
        }
        aside={
          <div className="portfolio-intro-meta">
            <span><strong>{projects.filter((project) => project.kind === "case-study").length}</strong> {isAr ? "دراسات حالة" : "case studies"}</span>
            <span><strong>{projects.filter((project) => project.kind === "open-source").length}</strong> {isAr ? "مشاريع مفتوحة" : "open-source builds"}</span>
          </div>
        }
      />
      <section className="page-section dark-page-section">
        <div className="shell">
          <PortfolioIndex locale={locale} projects={projects} />
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
