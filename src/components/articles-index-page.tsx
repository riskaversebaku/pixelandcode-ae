import { ArticleCard } from "@/components/article-card";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import type { Article } from "@/data/article-meta";
import { cmsPages } from "@/data/cms-pages";
import type { Locale } from "@/lib/i18n";
import { LINKEDIN } from "@/lib/site";
import { getPageStructuredData } from "@/lib/structured-data";

export function ArticlesIndexPage({
  locale,
  articles,
}: {
  locale: Locale;
  articles: Article[];
}) {
  const content = cmsPages.articles;

  return (
    <>
      <JsonLd data={getPageStructuredData(content.seo, locale)} />
      <PageIntro
        eyebrow={content.intro.eyebrow[locale]}
        title={<>{content.intro.title[locale]} <span>{content.intro.titleAccent[locale]}</span></>}
        copy={content.intro.copy[locale]}
        aside={
          <div className="article-intro-meta">
            <span><strong>{articles.length}</strong> {content.countLabel[locale]}</span>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">{content.linkedinLabel}</a>
          </div>
        }
      />
      <section className="page-section dark-page-section">
        <div className="shell">
          <div className="article-index-grid">
            {articles.map((article, index) => (
              <ArticleCard article={article} featured={index === 0} key={article.slug} locale={locale} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
