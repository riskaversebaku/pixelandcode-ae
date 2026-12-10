import { CtaBand } from "@/components/cta-band";
import { PageIntro } from "@/components/page-intro";
import { LINKEDIN } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

export function AboutPage({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const principles = isAr
    ? [
        ["هندسة تقود التسليم", "نركز على البنية والجودة وقابلية الصيانة والتكامل الحقيقي، لا على مخرجات سريعة يصعب تشغيلها."],
        ["ذكاء اصطناعي عملي", "نستخدم الذكاء الاصطناعي عندما يضيف قيمة قابلة للقياس داخل برنامج موثوق، لا كطبقة تسويقية منفصلة."],
        ["تعاون مرن وواضح", "نعمل عبر اكتشاف محدد، أو مشروع بنطاق واضح، أو دعم هندسي مستمر للفرق القائمة."],
        ["منظور دولي", "شركة مسجلة في دبي بحضور هندسي في براغ وتعاون عن بُعد مع فرق دولية."],
      ]
    : [
        ["Engineering-led delivery", "We focus on architecture, quality, maintainability and real integration—not fast output that becomes difficult to operate."],
        ["Practical intelligence", "We apply AI where it creates measurable value inside dependable software, not as a disconnected marketing layer."],
        ["Flexible collaboration", "Engage us for focused discovery, scoped delivery or ongoing specialist support within an existing team."],
        ["International perspective", "A Dubai-registered company with an engineering presence in Prague, working remotely with international teams."],
      ];

  return (
    <>
      <PageIntro
        eyebrow={isAr ? "عن PIXEL & CODE" : "About PIXEL & CODE"}
        title={isAr ? "هندسة دقيقة. ذكاء عملي." : "Precise engineering. Practical intelligence."}
        copy={isAr
          ? "PIXEL & CODE – FZCO شركة هندسة برمجيات مسجلة في دبي، تأسست في يونيو 2025، ولها حضور أوروبي في براغ."
          : "PIXEL & CODE – FZCO is a Dubai-registered software engineering company established in June 2025, with a European presence in Prague."}
      />
      <section className="border-y border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[10px] uppercase tracking-[.15em] text-accent">{isAr ? "ما نؤمن به" : "What we believe"}</p>
            <h2 className="mt-4 text-[clamp(2.3rem,5vw,4.8rem)] font-semibold leading-tight text-ink">
              {isAr ? "التقنية المتقدمة يجب أن تكون عملية وموثوقة." : "Advanced technology should be practical and dependable."}
            </h2>
          </div>
          <p className="text-[18px] leading-9 text-muted">
            {isAr
              ? "نصمم ونطور وندمج حلولاً رقمية تساعد المؤسسات على حل المشكلات المعقدة وتبسيط العمليات وبناء تجارب برمجية أفضل. نجمع انضباط هندسة المؤسسات مع إمكانات الذكاء الاصطناعي الحديثة، مع التركيز على النتيجة وليس الضجيج."
              : "We design, develop and integrate digital solutions that help organizations solve complex problems, streamline operations and create better software experiences. Our work combines enterprise engineering discipline with modern AI capabilities, focused on outcomes rather than hype."}
          </p>
        </div>
      </section>
      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <div className="grid border-t border-line sm:grid-cols-2">
            {principles.map(([title, copy], index) => (
              <article key={title} className={`border-b border-line py-8 sm:px-8 ${index % 2 === 0 ? "sm:ps-0" : "sm:border-s sm:pe-0"}`}>
                <span className="text-[9px] text-accent">0{index + 1}</span>
                <h3 className="mt-5 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-surface py-20 sm:py-24">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] items-center gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <img src="/brand/habib-founder-color.jpg" alt={isAr ? "حبيب محمدوف، مؤسس PIXEL & CODE" : "Habib Mammadov, founder of PIXEL & CODE"} className="mx-auto aspect-[4/5] w-full max-w-sm rounded-xl border border-line object-cover object-[center_32%]" />
          <div>
            <p className="text-[10px] uppercase tracking-[.15em] text-accent">{isAr ? "المؤسس" : "Founder"}</p>
            <h2 className="mt-4 text-4xl font-semibold text-ink">Habib Mammadov</h2>
            <p className="mt-2 text-xs uppercase tracking-[.1em] text-muted">Founder · Senior Software &amp; AI Engineer</p>
            <p className="mt-6 max-w-2xl text-[17px] leading-8 text-muted">
              {isAr
                ? "تتضمن خلفيته المهنية عملاً هندسياً في بيئات مؤسسية دولية مثل Pandora وNovartis، مع تركيز على React وNext.js وTypeScript وهندسة الواجهات الحديثة. تمتد اهتماماته الحالية إلى تطبيقات LLM والوكلاء وRAG والأتمتة وقابلية مراقبة الذكاء الاصطناعي."
                : "His professional background includes engineering work in international enterprise environments such as Pandora and Novartis, focused on React, Next.js, TypeScript and modern frontend architecture. His current work extends into LLM applications, agents, RAG, automation and AI observability."}
            </p>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink hover:border-accent hover:text-accent">
              {isAr ? "عرض LinkedIn" : "View LinkedIn"} ↗
            </a>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
