import Link from "next/link";
import { Icon } from "@/components/icons";
import { CtaBand } from "@/components/cta-band";
import { ProjectDemo } from "@/components/project-demo";
import { PixelField } from "@/components/pixel-field";
import { TechnologyLogo } from "@/components/technology-logo";
import { getLocalized, type Project } from "@/data/site-content";
import { localizedPath, type Locale } from "@/lib/i18n";

export function ProjectDetailPage({ locale, project }: { locale: Locale; project: Project }) {
  const isAr = locale === "ar";
  const title = getLocalized(locale, project.title);
  const hasExternal = Boolean(project.externalUrl);
  const showDemo = project.showDemo !== false;
  const projectMark = project.client === "Product concept" ? "<>" : project.client.slice(0, 1).toUpperCase();
  const caseStudySections = project.caseStudy
    ? [
        { label: isAr ? "السياق" : "Context", copy: project.caseStudy.context },
        { label: isAr ? "التحدي" : "Challenge", copy: project.caseStudy.challenge },
        { label: isAr ? "الحل" : "Solution", copy: project.caseStudy.solution },
      ]
    : [];

  return (
    <>
      <header className="motion-hero pb-10 pt-12 sm:pt-16">
        <PixelField />
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <Link href={localizedPath(locale, "/portfolio")} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted underline decoration-line-strong underline-offset-4 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <span aria-hidden="true" className="rtl:rotate-180">←</span> {isAr ? "كل الأعمال" : "All projects"}
          </Link>
          <div className="mt-9 grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
            <div>
              <div className="flex flex-wrap gap-3 text-[9px] uppercase tracking-[0.12em] text-muted">
                <span>{getLocalized(locale, project.category)}</span><span>·</span><span>{project.client}</span><span>·</span><span>{project.year}</span>
              </div>
              <h1 className="mt-4 text-[clamp(3rem,7vw,6rem)] font-semibold leading-[1.02] text-ink">{title}</h1>
            </div>
            <p className="max-w-xl text-[17px] leading-8 text-muted">{getLocalized(locale, project.description)}</p>
          </div>
          <div className="mt-10 flex items-center gap-5 border-t border-line pt-7">
            <span className="grid size-14 place-items-center border border-line-strong text-xs font-semibold text-accent">{projectMark}</span>
            <div>
              <span className="text-[9px] uppercase tracking-[.14em] text-muted">
                {project.attribution ? (isAr ? "النسبة" : "Attribution") : (isAr ? "العميل أو المنتج" : "Client or product")}
              </span>
              <strong className="mt-2 block text-sm leading-6 text-ink">
                {project.attribution ? getLocalized(locale, project.attribution) : project.client}
              </strong>
            </div>
          </div>
          <dl className="mt-7 grid gap-6 border-y border-line py-7 md:grid-cols-2 lg:grid-cols-4">
            <div className="px-1 md:border-e md:border-line md:pe-6">
              <dt className="text-[9px] uppercase tracking-[0.12em] text-muted">{isAr ? "المساهمة" : "Contribution"}</dt>
              <dd className="mt-2 text-sm leading-6 text-ink">{getLocalized(locale, project.highlights).slice(0, 2).join(" · ")}</dd>
            </div>
            <div className="px-1 md:border-e md:border-line md:px-6">
              <dt className="text-[9px] uppercase tracking-[0.12em] text-muted">
                {showDemo ? (isAr ? "جرّبه هنا" : "Try it here") : (isAr ? "نطاق المنتج" : "Product scope")}
              </dt>
              <dd className="mt-2 text-sm leading-6 text-ink">
                {showDemo ? getLocalized(locale, project.demoTask) : getLocalized(locale, project.summary)}
              </dd>
            </div>
            <div className="px-1 lg:border-e lg:border-line lg:px-6">
              <dt className="text-[9px] uppercase tracking-[0.12em] text-muted">{isAr ? "تكامل الذكاء الاصطناعي" : "AI integration"}</dt>
              <dd className="mt-2 text-sm leading-6 text-ink">
                {project.aiIntegration
                  ? getLocalized(locale, project.aiIntegration)
                  : isAr ? "ليس جزءاً من نطاق المشروع." : "Not part of this project scope."}
              </dd>
            </div>
            <div className="px-1 lg:ps-6">
              <dt className="text-[9px] uppercase tracking-[0.12em] text-muted">{isAr ? "المكان العام" : "Public destination"}</dt>
              <dd className="mt-2 text-sm leading-6 text-ink">
                {project.externalUrl ? (
                  <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                    {getLocalized(locale, project.externalLabel ?? { ar: "زيارة الموقع المباشر", en: "Visit live site" })} ↗
                  </a>
                ) : project.repositoryUrl ? (
                  <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                    {isAr ? "عرض المستودع" : "View repository"} ↗
                  </a>
                ) : showDemo
                  ? isAr ? "لا يتوفر رابط عام مؤكد؛ تتوفر معاينة محلية." : "No verified public link; an interactive local preview is available."
                  : isAr ? "لا يتوفر رابط عام مؤكد." : "No verified public link is available."}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {project.caseStudy && (
        <section className="border-y border-line bg-surface py-14 sm:py-18">
          <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
            <p className="text-[10px] uppercase tracking-[0.14em] text-accent">{isAr ? "دراسة الحالة" : "Case study"}</p>
            <div className="mt-8 grid border-t border-line lg:grid-cols-3">
              {caseStudySections.map(({ label, copy }, index) => (
                <article key={label} className={`border-b border-line py-8 lg:border-b-0 lg:px-8 ${index === 0 ? "lg:ps-0" : "lg:border-s"}`}>
                  <span className="text-[9px] uppercase tracking-[.14em] text-muted">0{index + 1} / {label}</span>
                  <p className="mt-5 text-[16px] leading-8 text-ink/80">{getLocalized(locale, copy)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.architecture && (
        <section className="border-b border-line bg-canvas py-14 sm:py-18">
          <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
            <p className="text-[10px] uppercase tracking-[0.14em] text-accent">{isAr ? "بنية المنظومة" : "System architecture"}</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold text-ink">
              {isAr ? "أربع طبقات تعمل كمنتج واحد" : "Four layers working as one product"}
            </h2>
            <div className="mt-9 grid border-t border-line md:grid-cols-2">
              {project.architecture.map((layer, index) => (
                <article
                  key={layer.name.en}
                  className={`border-b border-line py-8 md:px-8 ${index % 2 === 0 ? "md:ps-0" : "md:border-s md:pe-0"}`}
                >
                  <span className="text-[9px] uppercase tracking-[.14em] text-muted">
                    0{index + 1} / {getLocalized(locale, layer.name)}
                  </span>
                  <p className="mt-5 max-w-xl text-[16px] leading-8 text-ink/80">
                    {getLocalized(locale, layer.description)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {showDemo && <section id="demo" className="scroll-mt-24 border-y border-line bg-canvas py-10 sm:py-14">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] text-accent">{isAr ? "معاينة تفاعلية" : "Interactive preview"}</p>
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
      </section>}

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] gap-10 lg:grid-cols-[.55fr_1.45fr] lg:gap-20">
          <aside className="border-s border-line ps-5">
            <p className="text-[9px] uppercase tracking-[0.14em] text-muted">{isAr ? "نطاق المساهمة" : "Contribution scope"}</p>
            <p className="mt-3 text-sm leading-6 text-ink">{project.client}</p>
            <p className="mt-6 text-[9px] uppercase tracking-[0.14em] text-muted">{isAr ? "التقنيات" : "Technology"}</p>
            <ul className="mt-3 grid list-none grid-cols-2 gap-2 p-0">
              {project.stack.map((item) => (
                <li key={item} className="flex min-h-11 items-center gap-2 rounded border border-line bg-canvas px-2.5 text-[10px] text-ink/80">
                  <span className="grid size-7 shrink-0 place-items-center rounded border border-line bg-raised">
                    <TechnologyLogo technology={item} className="size-4" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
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
