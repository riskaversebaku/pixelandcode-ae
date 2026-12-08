import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { ProjectVisual } from "@/components/project-visual";
import { getLocalized, type Project } from "@/data/site-content";
import { localizedPath, type Locale } from "@/lib/i18n";

export function ProjectDetailPage({ locale, project }: { locale: Locale; project: Project }) {
  const isAr = locale === "ar";
  const title = getLocalized(locale, project.title);

  return (
    <>
      <section className="project-detail-hero">
        <div className="shell">
          <Link className="text-link" href={localizedPath(locale, "/portfolio")}>
            <Icon name="arrow-up" />{isAr ? "كل الأعمال" : "All projects"}
          </Link>
          <div className="project-detail-meta" style={{ marginTop: 40 }}>
            <span>{getLocalized(locale, project.category)}</span>
            <span>{project.client}</span>
            <span>{project.year}</span>
          </div>
          <h1 className="project-detail-title">{title}</h1>
          <p className="project-detail-intro">{getLocalized(locale, project.summary)}</p>
          <div className="project-hero-visual">
            <ProjectVisual large locale={locale} project={project} />
          </div>
        </div>
      </section>
      <section className="page-section light-page-section">
        <div className="shell project-detail-grid">
          <aside className="project-sidebar">
            <div className="project-sidebar-section">
              <span className="project-sidebar-label">{isAr ? "الجهة" : "Client"}</span>
              <span className="project-sidebar-value">{project.client}</span>
            </div>
            <div className="project-sidebar-section">
              <span className="project-sidebar-label">{isAr ? "التصنيف" : "Category"}</span>
              <span className="project-sidebar-value">{getLocalized(locale, project.category)}</span>
            </div>
            <div className="project-sidebar-section">
              <span className="project-sidebar-label">{isAr ? "التقنيات" : "Technology"}</span>
              <div className="project-stack">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
            {project.repositoryUrl && (
              <div className="project-sidebar-section">
                <span className="project-sidebar-label">{isAr ? "المصدر" : "Source"}</span>
                <a className="text-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">
                  GitHub <Icon name="arrow" />
                </a>
              </div>
            )}
          </aside>
          <div className="project-main-copy">
            <h2>{isAr ? "المشروع والمساهمة" : "Project and contribution"}</h2>
            <p>{getLocalized(locale, project.description)}</p>
            <h2>{isAr ? "مجالات العمل" : "Work focus"}</h2>
            <div className="project-highlights">
              {getLocalized(locale, project.highlights).map((highlight) => (
                <div className="project-highlight" key={highlight}>
                  <span><Icon name="check" /></span>
                  {highlight}
                </div>
              ))}
            </div>
            {project.externalUrl && (
              <div className="project-external">
                <a className="button button-ghost" href={project.externalUrl} target="_blank" rel="noreferrer">
                  {project.kind === "open-source"
                    ? (isAr ? "عرض مستودع GitHub" : "View GitHub repository")
                    : (isAr ? "زيارة المشروع" : "Visit project")}
                  <Icon name="arrow" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
