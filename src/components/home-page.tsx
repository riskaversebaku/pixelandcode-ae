import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { projects, services } from "@/data/site-content";
import articlesData from "@/data/articles.generated.json";
import type { Article } from "@/data/article-meta";
import { LINKEDIN, companies, EMAIL } from "@/lib/site";
import { localizedPath, ui, type Locale } from "@/lib/i18n";

const articles = articlesData as Article[];

const process = {
  ar: [
    ["نحدد المشكلة", "نفهم المستخدمين، القيود، الأنظمة الحالية، والقرار الذي يجب أن يتحسن."],
    ["نرسم الشكل التقني", "نحدد النطاق، البيانات، التكاملات، معايير الجودة وأصغر إصدار مفيد."],
    ["نبني على مراحل", "نسلّم شرائح عاملة وقابلة للمراجعة، ونختبر المسارات الحرجة في كل خطوة."],
    ["نطلق ونقوي", "نراقب الإنتاج، نغلق الحالات الحدّية، ونحوّل النتائج إلى الإصدار التالي."],
  ],
  en: [
    ["Map the problem", "Understand users, constraints, existing systems and the decision that needs to improve."],
    ["Shape the solution", "Define scope, data, integrations, quality criteria and the smallest useful release."],
    ["Build in increments", "Ship reviewable slices and test critical journeys at every step."],
    ["Launch and strengthen", "Monitor production, close edge cases and turn evidence into the next release."],
  ],
};

export function HomePage({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const copy = ui[locale];
  const featured = projects.filter((project) => project.featured).slice(0, 5);
  const latestArticles = articles.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-grid shell">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow">
              <span className="status-dot" />
              {isAr ? "استوديو هندسة برمجيات دولي" : "International software engineering studio"}
            </span>
            <h1>
              {isAr ? (
                <>
                  نبني برمجيات
                  <br />
                  <span className="text-sheen">ذكية وموثوقة.</span>
                </>
              ) : (
                <>
                  Intelligent software.
                  <br />
                  <span className="text-sheen">Built to be trusted.</span>
                </>
              )}
            </h1>
            <p className="hero-lede">
              {isAr
                ? "نصمم منتجات ووكلاء ذكاء اصطناعي وأنظمة مؤسسية تحوّل العمل المعقد إلى تجربة واضحة وقابلة للتحكم."
                : "We design AI agents, digital products and enterprise platforms that turn complex work into clear, controllable experiences."}
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={`mailto:${EMAIL}`}>
                {copy.cta.discuss}
                <Icon name="arrow" />
              </a>
              <Link className="button button-ghost" href={localizedPath(locale, "/portfolio")}>
                {copy.cta.work}
              </Link>
            </div>
            <div className="hero-proof">
              <span><strong>10+</strong>{isAr ? "سنوات خبرة" : "years building"}</span>
              <span><strong>5</strong>{isAr ? "أسواق دولية" : "global industries"}</span>
              <span><strong>Senior-led</strong>{isAr ? "من الفكرة إلى الإطلاق" : "idea to launch"}</span>
            </div>
          </div>

          <div className="hero-stage" aria-label={isAr ? "تصور لمنصة تشغيل ذكية" : "Intelligent operations platform visual"}>
            <div className="stage-orbit stage-orbit-one" />
            <div className="stage-orbit stage-orbit-two" />
            <div className="hero-window">
              <div className="window-top">
                <span className="window-dots"><i /><i /><i /></span>
                <span>operations / live</span>
                <span className="live-pill"><i /> LIVE</span>
              </div>
              <div className="window-body">
                <div className="agent-label">
                  <span className="agent-icon"><Icon name="spark" /></span>
                  <div>
                    <small>{isAr ? "وكيل العمليات" : "OPERATIONS AGENT"}</small>
                    <strong>{isAr ? "طلب صيانة جديد" : "New maintenance request"}</strong>
                  </div>
                </div>
                <div className="flow-line" />
                {[
                  [isAr ? "فهم الطلب" : "Understand request", isAr ? "مكتمل" : "done", "green"],
                  [isAr ? "التحقق من السياسة" : "Check policy", isAr ? "مكتمل" : "done", "green"],
                  [isAr ? "موافقة بشرية" : "Human approval", isAr ? "مطلوب" : "required", "orange"],
                  [isAr ? "تنفيذ موثق" : "Auditable action", isAr ? "جاهز" : "ready", "cyan"],
                ].map(([label, status, color], index) => (
                  <div className="flow-step" key={label}>
                    <span className={`flow-index ${color}`}>{String(index + 1).padStart(2, "0")}</span>
                    <span>{label}</span>
                    <b className={color}>{status}</b>
                  </div>
                ))}
                <div className="trace-card">
                  <div>
                    <small>trace_id</small>
                    <strong>pc-8f3a...47d</strong>
                  </div>
                  <span>{isAr ? "القرار محمي" : "decision guarded"}</span>
                </div>
              </div>
            </div>
            <div className="floating-chip chip-ai">AI</div>
            <div className="floating-chip chip-code">&lt;/&gt;</div>
            <div className="floating-metric">
              <span>RELIABILITY</span>
              <strong>96.4%</strong>
              <i><b /></i>
            </div>
          </div>
        </div>
        <div className="hero-noise" aria-hidden="true" />
      </section>

      <section className="trust-strip" aria-label={isAr ? "خبرة مع شركات عالمية" : "Experience with global teams"}>
        <div className="shell trust-inner">
          <span>{isAr ? "خبرة في مشاريع مع" : "Contributed to work with"}</span>
          <div>
            {companies.map((company) => <b key={company}>{company}</b>)}
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-dot" />{isAr ? "ما نبنيه" : "What we build"}</span>
              <h2>
                {isAr ? "قدرات مترابطة،" : "Connected capabilities,"}
                <br />
                <span>{isAr ? "نتيجة واحدة واضحة." : "one accountable outcome."}</span>
              </h2>
            </div>
            <p>
              {isAr
                ? "يمكن لكل خدمة أن تعمل وحدها، أو أن تتحد مع غيرها في فريق منتج كامل يعمل من الاكتشاف حتى التشغيل."
                : "Each service can stand alone, or combine into a complete product team from discovery through production."}
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className={`service-card accent-${service.accent}`} key={service.id}>
                <div className="service-top">
                  <span className="service-icon"><Icon name={service.icon} /></span>
                  <span className="service-number">{service.number}</span>
                </div>
                <span className="service-eyebrow">{service.eyebrow[locale]}</span>
                <h3>{service.title[locale]}</h3>
                <p>{service.description[locale]}</p>
                <ul>
                  {service.deliverables[locale].slice(0, 3).map((item) => (
                    <li key={item}><Icon name="check" />{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section work-section">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-dot" />{copy.common.selectedWork}</span>
              <h2>{isAr ? "أعمال تتجاوز" : "Work that goes"}<br /><span>{isAr ? "شكل الواجهة." : "beyond the interface."}</span></h2>
            </div>
            <div className="heading-action">
              <p>
                {isAr
                  ? "مشاريع في التجارة الإلكترونية، الحجوزات، العقارات، التأمين والمنتجات المؤسسية."
                  : "Projects across commerce, reservations, real estate, insurance and enterprise products."}
              </p>
              <Link className="text-link" href={localizedPath(locale, "/portfolio")}>
                {copy.cta.allProjects}<Icon name="arrow" />
              </Link>
            </div>
          </div>
          <div className="project-grid">
            {featured.map((project, index) => (
              <ProjectCard locale={locale} project={project} index={index} key={project.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="shell">
          <div className="process-layout">
            <div className="process-sticky">
              <span className="eyebrow"><span className="eyebrow-dot" />{isAr ? "طريقة العمل" : "How we work"}</span>
              <h2>{isAr ? "وضوح من البداية." : "Clarity from" }<br /><span>{isAr ? "وثقة عند الإطلاق." : "day one."}</span></h2>
              <p>
                {isAr
                  ? "لا نبقي المخاطر في نهاية المشروع. نوضّح القرارات والافتراضات ونتائج كل مرحلة قبل الانتقال إلى التالية."
                  : "We keep risk visible throughout delivery. Decisions, assumptions and outcomes stay explicit before the next stage begins."}
              </p>
              <a className="button button-ghost" href={`mailto:${EMAIL}`}>
                {copy.cta.discuss}<Icon name="arrow" />
              </a>
            </div>
            <div className="process-list">
              {process[locale].map(([title, description], index) => (
                <article className="process-step" key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <Icon name="arrow" />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section articles-home-section">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow"><span className="eyebrow-dot" />{copy.common.articles}</span>
              <h2>{isAr ? "أفكار من" : "Notes from the"}<br /><span>{isAr ? "خط البناء." : "build line."}</span></h2>
            </div>
            <div className="heading-action">
              <p>
                {isAr
                  ? "مقالات عن وكلاء الذكاء الاصطناعي، هندسة المنتجات، والتحول الرقمي — منشورة أولاً على LinkedIn."
                  : "Essays on AI agents, product engineering and digital transformation, originally published on LinkedIn."}
              </p>
              <a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">
                {copy.cta.visitProfile}<Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="article-grid">
            {latestArticles.map((article, index) => (
              <ArticleCard article={article} locale={locale} key={article.slug} featured={index === 0} />
            ))}
          </div>
        </div>
      </section>

      <section className="section founder-section" id="founder">
        <div className="shell founder-grid">
          <div className="founder-image-wrap">
            <div className="founder-frame">
              <div className="founder-grid-pattern" aria-hidden="true" />
              <img src="/brand/habib-founder-color.jpg" alt={isAr ? "حبيب محمدوف، مؤسس Pixel & Code" : "Habib Mammadov, founder of Pixel & Code"} />
              <span>FOUNDER / 01</span>
              <div className="founder-photo-caption">
                <strong>{isAr ? "هندسة يقودها المؤسس" : "Founder-led engineering"}</strong>
                <small>{isAr ? "دبي · فرق عالمية" : "Dubai · global teams"}</small>
              </div>
            </div>
            <div className="founder-orbit" aria-hidden="true" />
            <div className="founder-proof-card">
              <strong>10+</strong>
              <span>{isAr ? "سنوات من بناء المنتجات" : "years shipping products"}</span>
            </div>
          </div>
          <div className="founder-copy">
            <span className="eyebrow"><span className="eyebrow-dot" />{isAr ? "المؤسس" : "Founder"}</span>
            <h2>Habib Mammadov</h2>
            <p className="founder-role">Senior Software Engineer · React · Next.js · AI</p>
            <p>
              {isAr
                ? "أكثر من 10 سنوات في بناء تطبيقات ومنصات مؤسسية لفرق دولية. أؤسس Pixel&Code لتقديم هندسة يقودها الخبير، لا تنفيذاً منفصلاً عن القرار."
                : "More than 10 years building scalable applications and enterprise platforms for international teams. I founded Pixel&Code to deliver senior-led engineering, not disconnected implementation."}
            </p>
            <div className="founder-tags">
              {["React", "Next.js", "TypeScript", "AI Agents", "Architecture"].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">
              {copy.cta.visitProfile}<Icon name="arrow" />
            </a>
          </div>
          <div className="founder-note">
            <Icon name="quote" />
          </div>
        </div>
      </section>

      <CtaBand locale={locale} />
    </>
  );
}
