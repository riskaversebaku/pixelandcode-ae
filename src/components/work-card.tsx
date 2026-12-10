import Link from "next/link";
import { Icon } from "@/components/icons";
import { getLocalized, type Project } from "@/data/site-content";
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
  const isAr = locale === "ar";
  const projectPath = localizedPath(locale, `/portfolio/${project.slug}`);

  return (
    <article className={`group grid overflow-hidden rounded-xl border border-line bg-surface ${featured ? "md:grid-cols-[1.15fr_.85fr]" : ""}`}>
      <div className={`relative overflow-hidden bg-raised ${featured ? "min-h-72 md:min-h-full" : "aspect-[16/10]"}`}>
        {project.image ? (
          <img
            src={project.image}
            alt={getLocalized(locale, project.imageAlt)}
            className="size-full object-cover transition duration-300 group-hover:scale-[1.02]"
            loading={featured ? "eager" : "lazy"}
          />
        ) : (
          <div className="grid size-full min-h-64 place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(194,250,67,.18),transparent_45%),#151815] p-8">
            <span className="max-w-xs text-center font-mono text-sm leading-7 text-muted">{getLocalized(locale, project.title)}</span>
          </div>
        )}
        <span className="absolute start-4 top-4 rounded-md border border-line-strong bg-canvas/80 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted backdrop-blur">
          {project.image ? (isAr ? "مشروع" : "Project") : (isAr ? "تصور واضح" : "Clearly labelled concept")}
        </span>
      </div>
      <div className="flex min-h-64 flex-col p-6 md:p-8">
        <div className="flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
          <span>{getLocalized(locale, project.category)}</span>
          <span>{project.year}</span>
        </div>
        <h3 className="mt-5 text-2xl font-semibold text-ink">
          <Link href={projectPath} className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
            {getLocalized(locale, project.title)}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted">{getLocalized(locale, project.summary)}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((item) => <span key={item} className="rounded border border-line px-2 py-1 text-[9px] font-semibold text-muted">{item}</span>)}
          </div>
          <Link
            href={`${projectPath}#demo`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line-strong px-3 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {isAr ? "جرّب المعاينة" : "Try the demo"} <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </article>
  );
}
