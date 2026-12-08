import { ArticleCard } from "@/components/article-card";
import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import type { Article } from "@/data/article-meta";
import type { Locale } from "@/lib/i18n";
import { LINKEDIN } from "@/lib/site";

export function ArticlesIndexPage({
  locale,
  articles,
}: {
  locale: Locale;
  articles: Article[];
}) {
  const isAr = locale === "ar";

  return (
    <>
      <PageIntro
        eyebrow={isAr ? "الحقل المعرفي" : "Field notes"}
        title={
          isAr ? (
            <>أفكار من <span>خط البناء.</span></>
          ) : (
            <>Notes from the <span>build line.</span></>
          )
        }
        copy={
          isAr
            ? "مقالات عن وكلاء الذكاء الاصطناعي، هندسة المنتجات، والتحول الرقمي. المنشورات الأصلية متاحة أيضاً على LinkedIn."
            : "Essays on AI agents, product engineering and digital transformation. The original publications are also available on LinkedIn."
        }
        aside={
          <div className="article-intro-meta">
            <span><strong>{articles.length}</strong> {isAr ? "مقالات" : "articles"}</span>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn ↗</a>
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
