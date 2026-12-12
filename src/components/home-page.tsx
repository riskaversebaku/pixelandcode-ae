import Link from "next/link";
import { CapabilityAccordion } from "@/components/capability-accordion";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PixelField } from "@/components/pixel-field";
import { SelectedWork } from "@/components/selected-work";
import { cmsPages } from "@/data/cms-pages";
import { localizedArticleTitle } from "@/data/article-meta";
import { articles } from "@/lib/articles";
import { EMAIL, LINKEDIN } from "@/lib/site";
import { formatDate, localizedPath, ui, type Locale } from "@/lib/i18n";
import { getPageStructuredData } from "@/lib/structured-data";

export function HomePage({ locale }: { locale: Locale }) {
  const latestArticles = articles.slice(0, 3);
  const content = cmsPages.home;

  return (
    <>
      <JsonLd data={getPageStructuredData(content.seo, locale)} />
      <section className="motion-hero min-h-[calc(100svh-76px)] border-b border-line">
        <PixelField />
        <div className="mx-auto flex min-h-[calc(100svh-76px)] w-[min(1440px,calc(100%-40px))] flex-col justify-between pb-10 pt-16 sm:pb-14 sm:pt-24">
          <div>
            <p className="mb-8 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-muted">
              <span className="size-2 rounded-full bg-accent" />
              {content.hero.eyebrow[locale]}
            </p>
            <h1 className="max-w-[15ch] text-[clamp(3.2rem,7.8vw,8.4rem)] font-semibold leading-[.94] text-ink">
              {content.hero.title[locale]}
            </h1>
          </div>
          <div className="mt-16 grid gap-8 border-t border-line pt-7 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-[52ch] text-[17px] leading-8 text-muted sm:text-xl sm:leading-9">
              {content.hero.copy[locale]}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={localizedPath(locale, "/contact")} data-analytics-cta="home_hero" className="inline-flex min-h-14 items-center gap-3 rounded-full bg-accent px-7 text-sm font-bold text-accent-ink transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                {content.hero.primaryCta[locale]} <Icon name="arrow" />
              </Link>
              <Link href={localizedPath(locale, "/services")} className="inline-flex min-h-14 items-center rounded-full border border-line-strong px-7 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                {content.hero.secondaryCta[locale]}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SelectedWork locale={locale} />

      <section className="border-y border-line bg-surface py-24 sm:py-32">
        <div className="mx-auto grid w-[min(1440px,calc(100%-40px))] gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-accent">{content.whatWeBuild.eyebrow[locale]}</p>
            <h2 className="mt-5 max-w-[12ch] text-[clamp(2.7rem,5vw,5.8rem)] font-semibold leading-[1.02] text-ink">{content.whatWeBuild.title[locale]}</h2>
            <p className="mt-5 max-w-md text-[17px] leading-8 text-muted">{content.whatWeBuild.copy[locale]}</p>
          </div>
          <CapabilityAccordion locale={locale} />
        </div>
      </section>

      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="mb-10 max-w-2xl">
            <p className="text-[10px] uppercase tracking-[0.16em] text-accent">{content.process.eyebrow[locale]}</p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-tight text-ink">{content.process.title[locale]}</h2>
          </div>
          <ol className="grid list-none gap-0 border-y border-line p-0 sm:grid-cols-2 lg:grid-cols-4">
            {content.process.steps.map((step, index) => (
              <li key={step.title.en} className="border-b border-line p-6 sm:border-e last:border-e-0 lg:border-b-0">
                <span className="text-[10px] text-accent">0{index + 1}</span>
                <h3 className="mt-8 text-lg font-semibold text-ink">{step.title[locale]}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{step.copy[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] items-center gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-[410px]">
            <div className="relative overflow-hidden rounded-xl border border-line-strong bg-raised p-2">
              <img src={content.founder.image} alt={content.founder.imageAlt[locale]} className="aspect-[4/5] w-full rounded-lg object-cover object-[center_32%]" loading="lazy" />
              <span className="absolute start-5 top-5 rounded bg-canvas/85 px-2 py-1 text-[9px] uppercase tracking-[0.12em] text-accent">{content.founder.badge[locale]}</span>
            </div>
            <div className="absolute -end-3 top-8 rounded-lg bg-accent px-4 py-3 text-accent-ink shadow-xl">
              <strong className="block text-sm leading-none">{content.founder.lead[locale]}</strong>
              <span className="mt-1 block text-[10px] font-bold">{content.founder.leadDetail[locale]}</span>
            </div>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-accent">{content.founder.eyebrow[locale]}</p>
            <h2 className="mt-3 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-none text-ink">{content.founder.name}</h2>
            <p className="mt-4 text-[10px] uppercase tracking-[0.1em] text-muted">{content.founder.role[locale]}</p>
            <p className="mt-6 max-w-xl text-[17px] leading-8 text-muted">
              {content.founder.bio[locale]}
            </p>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              {content.founder.linkLabel[locale]} ↗
            </a>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold text-ink">{content.articlesSection.title[locale]}</h2>
            <Link href={localizedPath(locale, "/articles")} className="underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">{content.articlesSection.allLabel[locale]}</Link>
          </div>
          <div className="border-t border-line">
            {latestArticles.map((article) => (
              <Link key={article.slug} href={localizedPath(locale, `/articles/${article.slug}`)} className="group grid gap-3 border-b border-line py-6 text-ink sm:grid-cols-[12rem_1fr_auto] sm:items-center">
                <span className="text-[10px] uppercase tracking-[0.1em] text-muted">{formatDate(locale, article.publishedAt)}</span>
                <span className="text-lg font-medium leading-7 group-hover:text-accent">{localizedArticleTitle(locale, article)}</span>
                <span className="text-xs text-muted">{article.readingMinutes} {ui[locale].common.readTime}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <p className="max-w-[12ch] text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[1.02] text-ink">{content.finalCta.title[locale]}</p>
          <p className="mt-6 max-w-xl text-[17px] leading-8 text-muted">{content.finalCta.copy[locale]}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link href={localizedPath(locale, "/contact")} data-analytics-cta="home_final" className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-accent px-5 text-sm font-bold text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">{content.finalCta.buttonLabel[locale]} <Icon name="arrow" /></Link>
            <a href={`mailto:${EMAIL}`} className="text-sm text-muted underline decoration-line-strong underline-offset-4 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><bdi dir="ltr">{EMAIL}</bdi></a>
          </div>
        </div>
      </section>
    </>
  );
}
