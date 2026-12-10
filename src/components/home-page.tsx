import Link from "next/link";
import { CapabilityAccordion } from "@/components/capability-accordion";
import { Icon } from "@/components/icons";
import { PixelField } from "@/components/pixel-field";
import { WorkCard } from "@/components/work-card";
import { projects } from "@/data/site-content";
import articlesData from "@/data/articles.generated.json";
import type { Article } from "@/data/article-meta";
import { localizedArticleTitle } from "@/data/article-meta";
import { EMAIL, LINKEDIN, companies } from "@/lib/site";
import { formatDate, localizedPath, type Locale } from "@/lib/i18n";

const articles = articlesData as Article[];
const selectedSlugs = ["questerland-reservation-platform", "pandora-styling-studio", "propertyops"];

const process = {
  ar: [
    ["نحدد المشكلة", "ستعرف المستخدمين والقيود وما الذي يحتاج إلى تحسين."],
    ["نرسم الحل", "ستحصل على نطاق واضح، بنية، مخاطر، وخطة إصدار أول."],
    ["نبني بخطوات مرئية", "ستشاهد أجزاء عاملة ونتائج اختبار في كل مرحلة."],
    ["نطلق ونطور", "ستعرف ما نُشر، ما يجب مراقبته، والخطوة التالية."],
  ],
  en: [
    ["Map the problem", "You get a clear view of users, constraints and the decision to improve."],
    ["Shape the solution", "You receive scope, architecture, risks and a practical first-release plan."],
    ["Build in visible steps", "You see working increments and test evidence at every stage."],
    ["Launch and evolve", "You know what shipped, what to monitor and what comes next."],
  ],
};

export function HomePage({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const selected = selectedSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);
  const latestArticles = articles.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-canvas">
        <div className="mx-auto grid min-h-[700px] w-[min(1200px,calc(100%-40px))] items-center gap-12 py-16 lg:grid-cols-[1.16fr_.84fr] lg:gap-20 lg:py-24">
          <div className="max-w-[660px]">
            <p className="mb-6 inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              <span className="size-2 rounded-full bg-accent" />
              {isAr ? "استوديو هندسة برمجيات دولي" : "International software engineering studio"}
            </p>
            <h1 className="max-w-[10ch] text-[clamp(2.75rem,5.8vw,5.25rem)] font-semibold leading-[1.02] text-ink">
              {isAr ? "برمجيات تعرف متى تستشير الإنسان." : "Software that knows when to ask a human."}
            </h1>
            <p className="mt-7 max-w-[58ch] text-[17px] leading-8 text-muted">
              {isAr
                ? "نبني تدفقات ذكاء اصطناعي ومنتجات رقمية والأنظمة التي تربطها، بوضوح يحمي القرار ويجعل العمل قابلاً للفهم."
                : "We build AI workflows, digital products, and the systems that connect them."}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL}`} className="inline-flex min-h-12 items-center gap-3 whitespace-nowrap rounded-lg bg-accent px-5 text-sm font-bold text-accent-ink transition hover:bg-[#d4ff72] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                {isAr ? "ناقش مشروعك" : "Discuss a project"} <Icon name="arrow" />
              </a>
              <Link href={localizedPath(locale, "/portfolio")} className="inline-flex min-h-12 items-center whitespace-nowrap rounded-lg border border-line-strong px-5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                {isAr ? "استعرض الأعمال" : "Explore our work"}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[490px]">
            <PixelField locale={locale} />
            <div className="relative z-[1] mt-5 rounded-xl border border-line-strong bg-surface/95 p-4 shadow-2xl backdrop-blur-sm sm:p-5 md:mt-28">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">{isAr ? "سير عمل توضيحي" : "Illustrative workflow"}</span>
                <span className="rounded border border-line px-2 py-1 font-mono text-[8px] text-muted">PROPERTY OPS</span>
              </div>
              <div className="py-4">
                <small className="font-mono text-[9px] text-muted">REQUEST / 1042</small>
                <h2 className="mt-2 text-xl font-semibold text-ink">{isAr ? "توقف التدفئة في الشقة 18B" : "Heating failure in apartment 18B"}</h2>
              </div>
              <ol className="m-0 list-none space-y-2 p-0">
                {[
                  [isAr ? "تم استلام الطلب" : "Request received", isAr ? "مكتمل" : "Done", false],
                  [isAr ? "تم التحقق من السياسة" : "Policy checked", isAr ? "مكتمل" : "Done", false],
                  [isAr ? "موافقة بشرية مطلوبة" : "Human approval needed", isAr ? "القرار" : "Decision", true],
                  [isAr ? "الإجراء معلّق" : "Action pending", isAr ? "بانتظار" : "Waiting", false],
                ].map(([label, tag, active], index) => (
                  <li key={String(label)} className={`grid min-h-14 grid-cols-[2rem_1fr_auto] items-center gap-3 rounded-lg border px-3 ${active ? "border-accent bg-accent/10" : "border-line bg-canvas"}`}>
                    <span className={`grid size-7 place-items-center rounded-md font-mono text-[9px] ${active ? "bg-accent text-accent-ink" : "bg-raised text-muted"}`}>0{index + 1}</span>
                    <span className={`text-sm ${active ? "font-semibold text-ink" : "text-muted"}`}>{label}</span>
                    <span className={`font-mono text-[8px] uppercase tracking-[0.1em] ${active ? "text-accent" : "text-muted"}`}>{tag}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-line bg-surface">
        <div className="mx-auto flex w-[min(1200px,calc(100%-40px))] flex-wrap items-center gap-x-9 gap-y-3 py-6 text-xs text-muted">
          <span className="font-mono text-[9px] uppercase tracking-[0.14em]">{isAr ? "مساهمات في مشاريع مع" : "Contributed to work with"}</span>
          {companies.map((company) => <b key={company} className="font-medium text-ink/80">{company}</b>)}
        </div>
      </div>

      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{isAr ? "أعمال مختارة" : "Selected work"}</p>
              <h2 className="mt-3 max-w-[15ch] text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight text-ink">{isAr ? "ابدأ بالنتيجة التي يستخدمها العميل." : "Start with the outcome people use."}</h2>
            </div>
            <Link href={localizedPath(locale, "/portfolio")} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              {isAr ? "كل المشاريع" : "All projects"} <Icon name="arrow" />
            </Link>
          </div>
          <div className="grid gap-5">
            {selected.map((project, index) => project && <WorkCard featured={index === 0} key={project.slug} locale={locale} project={project} />)}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{isAr ? "ما نبنيه" : "What we build"}</p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-tight text-ink">{isAr ? "ست قدرات. مسؤولية واحدة." : "Six capabilities. One accountable team."}</h2>
            <p className="mt-5 max-w-md text-[17px] leading-8 text-muted">{isAr ? "كل مجال يعمل مستقلاً، ويمكن دمجه في فريق منتج واحد من الاكتشاف إلى التشغيل." : "Each discipline can stand alone, or combine into one product team from discovery through production."}</p>
          </div>
          <CapabilityAccordion locale={locale} />
        </div>
      </section>

      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{isAr ? "طريقة التسليم" : "How delivery works"}</p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-tight text-ink">{isAr ? "وضوح من البداية، وأدلة عند كل مرحلة." : "Clarity from day one, evidence at every stage."}</h2>
          </div>
          <ol className="grid list-none gap-0 border-y border-line p-0 sm:grid-cols-2 lg:grid-cols-4">
            {process[locale].map(([title, copy], index) => (
              <li key={title} className="border-b border-line p-6 sm:border-e last:border-e-0 lg:border-b-0">
                <span className="font-mono text-[10px] text-accent">0{index + 1}</span>
                <h3 className="mt-8 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] items-center gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-[410px]">
            <div className="relative overflow-hidden rounded-xl border border-line-strong bg-raised p-2">
              <img src="/brand/habib-founder-color.jpg" alt={isAr ? "حبيب محمدوف، مؤسس Pixel & Code" : "Habib Mammadov, founder of Pixel & Code"} className="aspect-[4/5] w-full rounded-lg object-cover object-[center_32%]" loading="lazy" />
              <span className="absolute start-5 top-5 rounded bg-canvas/85 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-accent">Founder / 01</span>
            </div>
            <div className="absolute -end-3 top-8 rounded-lg bg-accent px-4 py-3 text-accent-ink shadow-xl">
              <strong className="block text-2xl leading-none">10+</strong>
              <span className="mt-1 block text-[10px] font-bold">{isAr ? "سنوات في بناء المنتجات" : "years shipping products"}</span>
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{isAr ? "المؤسس" : "Founder"}</p>
            <h2 className="mt-3 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-none text-ink">Habib Mammadov</h2>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">Senior software engineer · React · Next.js · AI</p>
            <p className="mt-6 max-w-xl text-[17px] leading-8 text-muted">
              {isAr
                ? "أعمل مع فرق المنتج مباشرة على فهم المشكلة، هندسة الحل، التنفيذ، الاختبار والإطلاق. يزيل هذا الفاصل بين من يقرر ومن يبني."
                : "I work directly with product teams across discovery, architecture, implementation, testing and launch. That removes the gap between the people deciding and the people building."}
            </p>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              {isAr ? "الملف المهني على LinkedIn" : "View LinkedIn profile"} ↗
            </a>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold text-ink">{isAr ? "ملاحظات من خط البناء." : "Notes from the build line."}</h2>
            <Link href={localizedPath(locale, "/articles")} className="underline decoration-line-strong underline-offset-4 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">{isAr ? "كل المقالات" : "All articles"}</Link>
          </div>
          <div className="border-t border-line">
            {latestArticles.map((article) => (
              <Link key={article.slug} href={localizedPath(locale, `/articles/${article.slug}`)} className="group grid gap-3 border-b border-line py-6 text-ink sm:grid-cols-[12rem_1fr_auto] sm:items-center">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{formatDate(locale, article.publishedAt)}</span>
                <span className="text-lg font-medium leading-7 group-hover:text-accent">{localizedArticleTitle(locale, article)}</span>
                <span className="text-xs text-muted">{article.readingMinutes} {isAr ? "دقائق" : "min read"}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <p className="max-w-[12ch] text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[1.02] text-ink">{isAr ? "ما الذي يُبطئ فريقك؟" : "What slows your team down?"}</p>
          <p className="mt-6 max-w-xl text-[17px] leading-8 text-muted">{isAr ? "صف لنا التدفق أو المنتج باختصار. سنساعدك على تحديد المشكلة والخطوة العملية التالية." : "Describe the workflow or product briefly. We will help identify the problem and the practical next step."}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a href={`mailto:${EMAIL}`} className="inline-flex min-h-12 items-center gap-3 rounded-lg bg-accent px-5 text-sm font-bold text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">{isAr ? "راسلنا بخصوص مشروع" : "Email us about a project"} <Icon name="arrow" /></a>
            <a href={`mailto:${EMAIL}`} className="text-sm text-muted underline decoration-line-strong underline-offset-4 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><bdi dir="ltr">{EMAIL}</bdi></a>
          </div>
        </div>
      </section>
    </>
  );
}
