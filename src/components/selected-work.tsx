import Link from "next/link";
import { TechnologyLogo } from "@/components/technology-logo";
import { getLocalized, projects } from "@/data/site-content";
import { localizedPath, type Locale } from "@/lib/i18n";

const selectedProjects = [
  {
    slug: "questerland-reservation-platform",
    mark: "Q",
    brand: "QUESTERLAND",
  },
  {
    slug: "pandora-styling-studio",
    mark: "P",
    brand: "PANDORA",
  },
  {
    slug: "ai-agent-automation-platform",
    mark: "<>",
    brand: "PIXEL&CODE LABS",
  },
  {
    slug: "novartis-financial-platform",
    mark: "N",
    brand: "NOVARTIS / ENTERPRISE",
  },
] as const;

export function SelectedWork({ locale, showIntro = true }: { locale: Locale; showIntro?: boolean }) {
  const isAr = locale === "ar";
  const entries = selectedProjects.map((item) => ({
    ...item,
    project: projects.find((project) => project.slug === item.slug)!,
  }));

  return (
    <section className={`border-b border-line bg-black ${showIntro ? "py-24 sm:py-32" : "pb-24 pt-4 sm:pb-32 sm:pt-8"}`}>
      <div className="mx-auto w-[min(1440px,calc(100%-40px))]">
        {showIntro && <div className="grid gap-8 pb-12 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-accent">
              {isAr ? "أعمال مختارة" : "Selected work"}
            </p>
            <h2 className="mt-4 max-w-[10ch] text-[clamp(2.8rem,5.5vw,6.2rem)] font-semibold leading-[1.02] text-ink">
              {isAr ? "منتجات مبنية للاستخدام الحقيقي." : "Products built for real use."}
            </h2>
          </div>
          <p className="max-w-2xl text-[17px] leading-8 text-muted lg:justify-self-end">
            {isAr
              ? "دراسات مختارة تعرض المشكلة، والهندسة، ودور الذكاء الاصطناعي بوضوح—من دون صور زخرفية أو ادعاءات غير دقيقة."
              : "Selected engagements showing the problem, engineering stack and role of AI clearly—without decorative imagery or inflated claims."}
          </p>
        </div>}

        <div className="border-t border-line">
          {entries.map(({ project, mark, brand }, index) => (
            <article
              key={project.slug}
              className="group grid gap-8 border-b border-line py-10 transition-colors duration-300 hover:bg-white/[.025] sm:py-12 lg:grid-cols-[.42fr_1fr_.65fr_.9fr] lg:gap-10"
            >
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center border border-line-strong text-[10px] font-semibold text-accent transition-colors group-hover:border-accent">
                  {mark}
                </span>
                <div>
                  <span className="block text-[9px] text-muted">0{index + 1}</span>
                  <strong className="mt-3 block text-[11px] font-semibold tracking-[0.14em] text-ink">
                    {brand}
                  </strong>
                </div>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.14em] text-muted">
                  {project.year} / {getLocalized(locale, project.category)}
                </p>
                <h3 className="mt-3 text-[clamp(1.7rem,2.7vw,3rem)] font-semibold leading-tight text-ink">
                  <Link
                    href={localizedPath(locale, `/portfolio/${project.slug}`)}
                    className="transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {getLocalized(locale, project.title)}
                  </Link>
                </h3>
                <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted">
                  {getLocalized(locale, project.description)}
                </p>
                {project.attribution && (
                  <p className="mt-4 max-w-xl border-s-2 border-accent ps-3 text-[11px] leading-5 text-ink/70">
                    {getLocalized(locale, project.attribution)}
                  </p>
                )}
                {project.externalUrl && (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center text-xs font-semibold text-ink underline decoration-line-strong underline-offset-4 transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    {isAr ? "فتح النظام المباشر" : "Open live system"} ↗
                  </a>
                )}
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-[0.14em] text-accent">
                  {isAr ? "التقنيات" : "Technology"}
                </p>
                <ul className="mt-4 m-0 flex list-none flex-wrap gap-x-4 gap-y-2 p-0 text-[12px] text-ink/80">
                  {project.stack.map((item) => (
                    <li key={item} className="flex items-center gap-1.5 border-b border-line pb-1">
                      <TechnologyLogo technology={item} className="size-3.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="flex items-center gap-2 text-[9px] uppercase tracking-[0.14em] text-accent">
                  <span className="size-1.5 bg-accent" />
                  {isAr ? "تكامل الذكاء الاصطناعي" : "AI integration"}
                </p>
                <p className="mt-4 text-[14px] leading-7 text-muted">
                  {project.aiIntegration
                    ? getLocalized(locale, project.aiIntegration)
                    : isAr
                      ? "ليس جزءاً من نطاق المشروع."
                      : "Not part of this project scope."}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
