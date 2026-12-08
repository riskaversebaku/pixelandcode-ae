import Link from "next/link";
import type { Article } from "@/data/article-meta";
import {
  articleCategory,
  articleMeta,
  localizedArticleExcerpt,
  localizedArticleTitle,
} from "@/data/article-meta";
import { formatDate, localizedPath, type Locale } from "@/lib/i18n";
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
  const tone = articleMeta[article.slug]?.tone ?? "lime";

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
          <span className="article-category">{articleCategory(locale, article.slug)}</span>
        </div>
        <div className="article-card-body">
          <div className="article-date-row">
            <span>{formatDate(locale, article.publishedAt)}</span>
            <span>{article.readingMinutes} {locale === "ar" ? "دقيقة" : "min"}</span>
          </div>
          <h3>{localizedArticleTitle(locale, article)}</h3>
          <p>{localizedArticleExcerpt(locale, article)}</p>
          <span className="text-link">
            {locale === "ar" ? "اقرأ المقال" : "Read article"}
            <Icon name="arrow" />
          </span>
        </div>
      </Link>
    </article>
  );
}
