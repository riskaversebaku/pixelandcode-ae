import Link from "next/link";
import type { Article } from "@/data/article-meta";
import {
  articleCategory,
  localizedArticleExcerpt,
  localizedArticleTitle,
} from "@/data/article-meta";
import { formatDate, localizedPath, ui, type Locale } from "@/lib/i18n";
import { Icon } from "@/components/icons";

export function ArticleCard({
  article,
  locale,
  featured = false,
}: {
  article: Article;
  locale: Locale;
  featured?: boolean;
}) {
  const tone = article.tone;

  return (
    <article className={`article-card article-card-${tone} ${featured ? "article-card-featured" : ""}`}>
      <Link href={localizedPath(locale, `/articles/${article.slug}`)}>
        <div className="article-art">
          {article.localCover && !article.localCover.endsWith("09.jpg") ? (
            <img src={article.localCover} alt="" loading="lazy" />
          ) : (
            <div className="article-art-fallback">
              <span>PIXEL</span>
              <strong>&amp;CODE</strong>
            </div>
          )}
          <span className="article-category">{articleCategory(locale, article)}</span>
        </div>
        <div className="article-card-body">
          <div className="article-date-row">
            <span>{formatDate(locale, article.publishedAt)}</span>
            <span>{article.readingMinutes} {ui[locale].common.readTime}</span>
          </div>
          <h3>{localizedArticleTitle(locale, article)}</h3>
          <p>{localizedArticleExcerpt(locale, article)}</p>
          <span className="text-link">
            {ui[locale].cta.read}
            <Icon name="arrow" />
          </span>
        </div>
      </Link>
    </article>
  );
}
