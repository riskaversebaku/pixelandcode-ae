import Link from "next/link";
import { Icon } from "@/components/icons";
import { ProjectVisual } from "@/components/project-visual";
import type { Project } from "@/data/site-content";
import { localizedPath, type Locale } from "@/lib/i18n";
import { getLocalized } from "@/data/site-content";

export function ProjectCard({
  project,
  locale,
  index,
}: {
  project: Project;
  locale: Locale;
  index: number;
}) {
  return (
    <article className={`project-card ${index % 5 === 0 ? "project-card-wide" : ""}`}>
      <Link href={localizedPath(locale, `/portfolio/${project.slug}`)} aria-label={getLocalized(locale, project.title)}>
        <ProjectVisual locale={locale} project={project} />
        <div className="project-card-content">
          <div className="project-card-meta">
            <span>{getLocalized(locale, project.category)}</span>
            <span>{project.year}</span>
          </div>
          <h3>{getLocalized(locale, project.title)}</h3>
          <p>{getLocalized(locale, project.summary)}</p>
          <span className="text-link">
            {locale === "ar" ? "عرض دراسة الحالة" : "View case study"}
            <Icon name="arrow" />
          </span>
        </div>
      </Link>
    </article>
  );
}
