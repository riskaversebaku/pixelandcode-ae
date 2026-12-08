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
    <article
      className={`project-card ${
        index % 5 === 0 || project.category.en === "Real estate" ? "project-card-wide" : ""
      }`}
    >
      <Link href={localizedPath(locale, `/portfolio/${project.slug}`)} aria-label={getLocalized(locale, project.title)}>
        <ProjectVisual locale={locale} project={project} />
        <div className="project-card-content">
          <div className="project-card-meta">
            <span className="project-card-index">P-{String(index + 1).padStart(2, "0")}</span>
            <span>{getLocalized(locale, project.category)}</span>
            <span>{project.kind === "open-source"
              ? (locale === "ar" ? "مفتوح المصدر" : "Open source")
              : project.year}</span>
          </div>
          <h3>{getLocalized(locale, project.title)}</h3>
          <p>{getLocalized(locale, project.summary)}</p>
          <div className="project-card-footer">
            <div className="project-card-stack">
              {project.stack.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
            </div>
            <span className="project-card-arrow" aria-hidden="true"><Icon name="arrow" /></span>
          </div>
        </div>
      </Link>
    </article>
  );
}
