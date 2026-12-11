import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PixelField } from "@/components/pixel-field";
import { ScrollToTop } from "@/components/scroll-to-top";
import type { Article, ArticleBlock } from "@/data/article-meta";
import {
  articleCategory,
  localizedArticleExcerpt,
  localizedArticleTitle,
} from "@/data/article-meta";
import { cmsSettings } from "@/lib/cms-settings";
import { formatDate, localizedPath, ui, type Locale } from "@/lib/i18n";
import { LINKEDIN } from "@/lib/site";
import { getArticleSchema } from "@/lib/structured-data";
import Link from "next/link";

function looksLikeHeading(block: ArticleBlock) {
  return (
    block.type === "heading" ||
    (block.type === "paragraph" &&
      block.text.length < 105 &&
      !/[.!?…]$/.test(block.text) &&
      (/^\d+(\.\d+)?\s/.test(block.text) || /^[A-Z][^.]*:/.test(block.text)))
  );
}

export function ArticleDetailPage({ locale, article }: { locale: Locale; article: Article }) {
  const isAr = locale === "ar";
  const labels = cmsSettings.articleDetail;

  return (
    <>
      <JsonLd data={getArticleSchema(article, locale)} />
      <header className="motion-hero article-detail-header">
        <PixelField />
        <div className="shell">
          <Link className="text-link" href={localizedPath(locale, "/articles")}>
            <Icon name="arrow-up" />{labels.back[locale]}
          </Link>
          <div className="article-detail-heading" style={{ marginTop: 38 }}>
            <div className="article-detail-meta">
              <span>{articleCategory(locale, article)}</span>
              <span>{formatDate(locale, article.publishedAt)}</span>
              <span>{article.readingMinutes} {ui[locale].common.readTime}</span>
            </div>
            <h1>{localizedArticleTitle(locale, article)}</h1>
            <p className="project-detail-intro">{localizedArticleExcerpt(locale, article)}</p>
          </div>
          {article.localCover && !article.localCover.endsWith("09.jpg") && (
            <div className="article-cover">
              <img src={article.localCover} alt="" />
            </div>
          )}
        </div>
      </header>
      <section className="page-section light-page-section">
        <div className="shell article-content-layout">
          <aside className="article-aside">
            <span className="article-aside-label">{ui[locale].common.originalArticle}</span>
            <p>{labels.mirrorNote[locale]}</p>
            <a className="button button-ghost" href={article.url} target="_blank" rel="noreferrer">
              LinkedIn <Icon name="arrow" />
            </a>
          </aside>
          <article className="article-prose" lang="en" dir="ltr">
            {isAr && (
              <div className="article-language-note">
                {labels.languageNote.ar}
              </div>
            )}
            {article.blocks.map((block, index) => {
              if (looksLikeHeading(block) && block.type !== "list" && block.type !== "quote") {
                return <h2 key={`${block.type}-${index}`}>{block.text}</h2>;
              }
              if (block.type === "quote") {
                return <blockquote key={`quote-${index}`}>{block.text}</blockquote>;
              }
              if (block.type === "list") {
                return (
                  <ul key={`list-${index}`}>
                    {block.items.map((item, itemIndex) => <li key={`${itemIndex}-${item}`}>{item}</li>)}
                  </ul>
                );
              }
              return <p key={`paragraph-${index}`}>{block.text}</p>;
            })}
            <div className="article-follow">
              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                {labels.follow[locale]} <Icon name="arrow" />
              </a>
            </div>
          </article>
        </div>
      </section>
      <ScrollToTop locale={locale} />
    </>
  );
}
