import Link from "next/link";
import { Icon } from "@/components/icons";
import { ProjectMedia } from "@/components/project-media";
import { getLocalized, type Project } from "@/data/site-content";
import { cmsSettings } from "@/lib/cms-settings";
import { localizedPath, type Locale } from "@/lib/i18n";

export function WorkCard({
  project,
  locale,
  featured = false,
}: {
  project: Project;
  locale: Locale;
  featured?: boolean;
}) {
  const projectPath = localizedPath(locale, `/portfolio/${project.slug}`);

  return (
    <article className={`group grid overflow-hidden rounded-xl border border-line bg-surface ${featured ? "md:grid-cols-[1.15fr_.85fr]" : ""}`}>
      <ProjectMedia project={project} locale={locale} loading={featured ? "eager" : "lazy"} className="self-start p-3 pb-0 sm:p-4 sm:pb-0" />
      <div className="flex min-h-64 flex-col p-6 md:p-8">
        <div className="flex items-center justify-between gap-3 text-[9px] uppercase tracking-[0.12em] text-muted">
          <span>{getLocalized(locale, project.category)}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="mt-5 text-2xl font-semibold text-ink">
          <Link href={projectPath} className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
            {getLocalized(locale, project.title)}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted">{getLocalized(locale, project.summary)}</p>
        <div className="mt-auto flex flex-col items-start gap-4 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((item) => <span key={item} className="rounded border border-line px-2 py-1 text-[9px] font-semibold text-muted">{item}</span>)}
          </div>
          <Link
            href={`${projectPath}#demo`}
            className="inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-lg border border-line-strong px-3 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto sm:justify-start"
          >
            {cmsSettings.listingLabels.tryDemo[locale]} <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </article>
  );
}
