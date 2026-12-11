import Link from "next/link";
import { TechnologyLogo } from "@/components/technology-logo";
import { cmsProjects } from "@/data/cms-projects";
import { getLocalized } from "@/data/site-content";
import { cmsSettings } from "@/lib/cms-settings";
import { localizedPath, type Locale } from "@/lib/i18n";

const selectedProjectSlugs = [
  "questerland-reservation-platform",
  "pandora-styling-studio",
  "ai-agent-automation-platform",
  "novartis-financial-platform",
] as const;

export function SelectedWork({ locale, showIntro = true }: { locale: Locale; showIntro?: boolean }) {
  const content = cmsSettings.selectedWork;
  const entries = selectedProjectSlugs.map((slug) => ({
    project: cmsProjects.find((project) => project.slug === slug)!,
  }));

  return (
    <section className={`border-b border-line bg-black ${showIntro ? "py-24 sm:py-32" : "pb-24 pt-4 sm:pb-32 sm:pt-8"}`}>
      <div className="mx-auto w-[min(1440px,calc(100%-40px))]">
        {showIntro && <div className="grid gap-8 pb-12 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-accent">
              {content.eyebrow[locale]}
            </p>
            <h2 className="mt-4 max-w-[10ch] text-[clamp(2.8rem,5.5vw,6.2rem)] font-semibold leading-[1.02] text-ink">
              {content.title[locale]}
            </h2>
          </div>
          <p className="max-w-2xl text-[17px] leading-8 text-muted lg:justify-self-end">
            {content.copy[locale]}
          </p>
        </div>}

        <div className="border-t border-line">
          {entries.map(({ project }, index) => (
            <article
              key={project.slug}
              className="group grid gap-8 border-b border-line py-10 transition-colors duration-300 hover:bg-white/[.025] sm:py-12 lg:grid-cols-[.42fr_1fr_.65fr_.9fr] lg:gap-10"
            >
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center border border-line-strong text-[10px] font-semibold text-accent transition-colors group-hover:border-accent">
                  {project.brandMark ?? project.client.slice(0, 1)}
                </span>
                <div>
                  <span className="block text-[9px] text-muted">0{index + 1}</span>
                  <strong className="mt-3 block text-[11px] font-semibold tracking-[0.14em] text-ink">
                    {project.brandLabel ?? project.client.toUpperCase()}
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
                    {content.liveSystem[locale]} ↗
                  </a>
                )}
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-[0.14em] text-accent">
                  {content.technology[locale]}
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
                  {content.aiIntegration[locale]}
                </p>
                <p className="mt-4 text-[14px] leading-7 text-muted">
                  {project.aiIntegration
                    ? getLocalized(locale, project.aiIntegration)
                    : content.noAi[locale]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
