import Link from "next/link";
import { Icon } from "@/components/icons";
import { CtaBand } from "@/components/cta-band";
import { ProjectDemo } from "@/components/project-demo";
import { ProjectMedia } from "@/components/project-media";
import { getLocalized, type Project } from "@/data/site-content";
import { localizedPath, type Locale } from "@/lib/i18n";

export function ProjectDetailPage({ locale, project }: { locale: Locale; project: Project }) {
  const isAr = locale === "ar";
  const title = getLocalized(locale, project.title);
  const hasExternal = Boolean(project.externalUrl);

  return (
    <>
      <header className="bg-canvas pb-10 pt-12 sm:pt-16">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <Link href={localizedPath(locale, "/portfolio")} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted underline decoration-line-strong underline-offset-4 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <span aria-hidden="true" className="rtl:rotate-180">←</span> {isAr ? "كل الأعمال" : "All projects"}
          </Link>
          <div className="mt-9 grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <div className="flex flex-wrap gap-3 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                <span>{getLocalized(locale, project.category)}</span><span>·</span><span>{project.client}</span><span>·</span><span>{project.year}</span>
              </div>
              <h1 className="mt-4 text-[clamp(3rem,7vw,6rem)] font-semibold leading-[1.02] text-ink">{title}</h1>
            </div>
            <p className="max-w-xl text-[17px] leading-8 text-muted">{getLocalized(locale, project.description)}</p>
          </div>
          <ProjectMedia project={project} locale={locale} loading="eager" fullSize className="mx-auto mt-10 max-w-[1060px]" />
          <dl className="mt-8 grid gap-3 border-y border-line py-6 md:grid-cols-3">
            <div className="px-1 md:border-e md:border-line md:pe-6">
              <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">{isAr ? "المساهمة" : "Contribution"}</dt>
              <dd className="mt-2 text-sm leading-6 text-ink">{getLocalized(locale, project.highlights).slice(0, 2).join(" · ")}</dd>
            </div>
            <div className="px-1 md:border-e md:border-line md:px-6">
              <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">{isAr ? "جرّبه هنا" : "Try it here"}</dt>
              <dd className="mt-2 text-sm leading-6 text-ink">{getLocalized(locale, project.demoTask)}</dd>
            </div>
            <div className="px-1 md:ps-6">
              <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">{isAr ? "المكان العام" : "Public destination"}</dt>
              <dd className="mt-2 text-sm leading-6 text-ink">
                {project.externalUrl ? (
                  <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                    {getLocalized(locale, project.externalLabel ?? { ar: "زيارة الموقع المباشر", en: "Visit live site" })} ↗
                  </a>
                ) : project.repositoryUrl ? (
                  <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                    {isAr ? "عرض المستودع" : "View repository"} ↗
                  </a>
                ) : isAr ? "لا يتوفر رابط عام مؤكد؛ تتوفر معاينة محلية." : "No verified public link; an interactive local preview is available."}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <section id="demo" className="scroll-mt-24 border-y border-line bg-canvas py-10 sm:py-14">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">{isAr ? "معاينة تفاعلية" : "Interactive preview"}</p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">{isAr ? "جرّب الخطوة الأساسية" : "Try the core task"}</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.repositoryUrl && (
                <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 text-xs font-semibold text-ink hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  {isAr ? "عرض المستودع ↗" : "View repository ↗"}
                </a>
              )}
              {project.externalUrl && project.externalUrl !== project.repositoryUrl && (
                <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 text-xs font-semibold text-ink hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  {getLocalized(locale, project.externalLabel ?? { ar: "زيارة الموقع", en: "Visit live site" })} ↗
                </a>
              )}
            </div>
          </div>
          <ProjectDemo demoKey={project.demoKey} locale={locale} />
          {!hasExternal && <p className="mt-4 text-xs text-muted">{isAr ? "لم يُقدّم رابط عام مؤكد · تتوفر معاينة تفاعلية" : "No verified public link supplied · interactive preview available"}</p>}
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] gap-10 lg:grid-cols-[.55fr_1.45fr] lg:gap-20">
          <aside className="border-s border-line ps-5">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">{isAr ? "نطاق المساهمة" : "Contribution scope"}</p>
            <p className="mt-3 text-sm leading-6 text-ink">{project.client}</p>
            <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">{isAr ? "التقنيات" : "Technology"}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{project.stack.map((item) => <span key={item} className="rounded border border-line px-2 py-1 text-[10px] text-muted">{item}</span>)}</div>
          </aside>
          <article>
            <h2 className="text-3xl font-semibold text-ink">{isAr ? "ما بُني ولماذا" : "What was built and why"}</h2>
            <p className="mt-5 max-w-3xl text-[17px] leading-8 text-muted">{getLocalized(locale, project.description)}</p>
            <ul className="mt-8 grid list-none gap-3 p-0 sm:grid-cols-2">
              {getLocalized(locale, project.highlights).map((item) => (
                <li key={item} className="flex min-h-14 items-center gap-3 rounded-lg border border-line bg-canvas px-4 text-sm text-ink"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-accent-ink"><Icon name="check" /></span>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
