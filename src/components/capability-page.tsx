import { CtaBand } from "@/components/cta-band";
import { Icon } from "@/components/icons";
import { PageIntro } from "@/components/page-intro";
import type { Locale } from "@/lib/i18n";

type Localized = { ar: string; en: string };

export type CapabilityContent = {
  eyebrow: Localized;
  title: Localized;
  copy: Localized;
  sectionTitle: Localized;
  capabilities: Array<{ title: Localized; copy: Localized }>;
  applicationsTitle: Localized;
  applications: Localized[];
  note: Localized;
};

export const capabilityContent = {
  ai: {
    eyebrow: { ar: "هندسة الذكاء الاصطناعي", en: "AI engineering" },
    title: { ar: "ذكاء اصطناعي يعمل بعد العرض التجريبي.", en: "AI that works beyond the demo." },
    copy: {
      ar: "نصمم وندمج تطبيقات ذكاء اصطناعي تتعامل مع معلومات وأنظمة أعمال حقيقية، مع صلاحيات وحدود ومراقبة واضحة.",
      en: "We design and integrate AI-enabled software that works with real business information and systems, with explicit permissions, controls and observability.",
    },
    sectionTitle: { ar: "من النموذج إلى تدفق موثوق", en: "From model to reliable workflow" },
    capabilities: [
      { title: { ar: "وكلاء وأدوات", en: "Agents and tool use" }, copy: { ar: "تدفقات متعددة الخطوات تربط النماذج بالأدوات والأنظمة والموافقات البشرية.", en: "Multi-step workflows connecting models to tools, business systems and human approvals." } },
      { title: { ar: "RAG والمعرفة", en: "RAG and knowledge" }, copy: { ar: "مساعدات بحث ومعرفة تعتمد على مصادر المؤسسة مع استرجاع وإسناد واضح.", en: "Knowledge assistants grounded in organizational sources with explicit retrieval and citations." } },
      { title: { ar: "المستندات والبحث", en: "Documents and search" }, copy: { ar: "استخراج منظم ومعالجة مستندات وبحث ذكي ضمن تدفقات قابلة للمراجعة.", en: "Structured extraction, document processing and intelligent search inside reviewable workflows." } },
      { title: { ar: "المراقبة والتقييم", en: "Observability and evaluation" }, copy: { ar: "تتبّع التنفيذ، ومجموعات تقييم، وحواجز أمان لفهم السلوك وتحسين الموثوقية.", en: "Execution tracing, evaluation sets and guardrails to understand behavior and improve reliability." } },
    ],
    applicationsTitle: { ar: "أين نطبقه", en: "Where it applies" },
    applications: [
      { ar: "مساعدات المعرفة الداخلية والأسئلة على المستندات", en: "Internal knowledge assistants and document Q&A" },
      { ar: "دعم العملاء والفرق الداخلية", en: "Customer and internal support augmentation" },
      { ar: "تدفقات البحث والتحليل", en: "Research and analysis workflows" },
      { ar: "أتمتة عمليات أعمال متعددة الخطوات", en: "Multi-step business process automation" },
    ],
    note: {
      ar: "نميز بوضوح بين النماذج الأولية والقدرات المثبتة في الإنتاج، ونحدد المخاطر قبل اختيار النموذج أو البنية.",
      en: "We distinguish prototypes from production-proven capabilities and identify operational risks before selecting a model or architecture.",
    },
  },
  software: {
    eyebrow: { ar: "تطوير البرمجيات المخصصة", en: "Custom software development" },
    title: { ar: "برمجيات مبنية حول عملك.", en: "Software built around your business." },
    copy: {
      ar: "نبني تطبيقات ومنصات مخصصة تدعم متطلبات العمل الحالية وتستطيع التطور مع العمليات والفرق.",
      en: "We build tailored applications and platforms that support current business requirements and evolve with operations and teams.",
    },
    sectionTitle: { ar: "منتج كامل، لا واجهة منفصلة", en: "A complete product, not an isolated interface" },
    capabilities: [
      { title: { ar: "تطبيقات ومنصات", en: "Applications and platforms" }, copy: { ar: "تطبيقات مؤسسات ومنصات SaaS وبوابات عملاء وأدوات تشغيل داخلية.", en: "Enterprise applications, SaaS platforms, customer portals and internal operational tools." } },
      { title: { ar: "واجهات API وتكامل", en: "APIs and integration" }, copy: { ar: "واجهات موثوقة وتكاملات وخدمات تربط المنتج بالأنظمة القائمة.", en: "Reliable APIs, integrations and services connecting the product to existing systems." } },
      { title: { ar: "الهوية والصلاحيات", en: "Identity and permissions" }, copy: { ar: "مصادقة وأدوار وصلاحيات ومسارات آمنة مبنية وفق حاجة المستخدم.", en: "Authentication, roles, permissions and secure journeys designed around user needs." } },
      { title: { ar: "التحديث المرحلي", en: "Practical modernization" }, copy: { ar: "تحديث تطبيقات قائمة بخطة تدريجية تقلل المخاطر وتحافظ على استمرارية العمل.", en: "Modernizing existing applications through staged plans that reduce risk and preserve continuity." } },
    ],
    applicationsTitle: { ar: "نماذج التعاون", en: "Typical engagements" },
    applications: [
      { ar: "إطلاق منتج أو MVP محدد", en: "A focused product or MVP launch" },
      { ar: "منصة تشغيل داخلية", en: "An internal operations platform" },
      { ar: "بوابة عملاء أو شركاء", en: "A customer or partner portal" },
      { ar: "تحديث تطبيق وإعادة هندسة التكاملات", en: "Application modernization and integration redesign" },
    ],
    note: {
      ar: "نبدأ من سير العمل والنتيجة المطلوبة، ثم نختار البنية والتقنيات المناسبة بدلاً من فرض قالب جاهز.",
      en: "We start with the workflow and required outcome, then select an appropriate architecture rather than forcing a predefined stack.",
    },
  },
  enterprise: {
    eyebrow: { ar: "هندسة واجهات المؤسسات", en: "Enterprise engineering" },
    title: { ar: "هندسة واجهات على مستوى المؤسسات.", en: "Enterprise-grade frontend engineering." },
    copy: {
      ar: "خبرة متخصصة في تطبيقات React وNext.js وTypeScript المعقدة، من الهندسة والتحديث إلى أنظمة التصميم والجودة.",
      en: "Specialist engineering for complex React, Next.js and TypeScript applications, from architecture and modernization to design systems and quality.",
    },
    sectionTitle: { ar: "عمق هندسي للواجهات المعقدة", en: "Engineering depth for complex interfaces" },
    capabilities: [
      { title: { ar: "الهندسة والتحديث", en: "Architecture and modernization" }, copy: { ar: "حدود وحدات واضحة وخطط انتقال عملية لتقليل التعقيد دون إيقاف التسليم.", en: "Clear module boundaries and practical migration plans that reduce complexity without stopping delivery." } },
      { title: { ar: "المكونات وأنظمة التصميم", en: "Components and design systems" }, copy: { ar: "مكونات قابلة لإعادة الاستخدام وعقود واجهة متسقة وتوثيق يساعد الفرق على التوسع.", en: "Reusable components, consistent interface contracts and documentation that help teams scale." } },
      { title: { ar: "البيانات والتكامل", en: "Data and integration" }, copy: { ar: "إدارة حالة وخادم، وتكامل REST، وتجارب تحميل وأخطاء واضحة.", en: "Client and server-state architecture, REST integration, and clear loading and error experiences." } },
      { title: { ar: "الأداء والوصول والجودة", en: "Performance, accessibility and quality" }, copy: { ar: "قياس وتحسين الأداء والوصول والاستجابة مع اختبارات وأدوات تطوير آلية.", en: "Measured performance, accessibility and responsiveness backed by automated tests and developer tooling." } },
    ],
    applicationsTitle: { ar: "كيف ندعم الفرق", en: "How we support teams" },
    applications: [
      { ar: "مراجعة هندسة أو خطة تحديث", en: "Architecture review or modernization plan" },
      { ar: "قدرة هندسية متخصصة ضمن فريق قائم", en: "Specialist engineering within an existing team" },
      { ar: "نظام تصميم أو مكتبة مكونات", en: "Design system or component platform" },
      { ar: "تسليم ميزة أو مسار منتج محدد", en: "Delivery of a focused product capability" },
    ],
    note: {
      ar: "تمثل Pandora وNovartis خبرة مهنية للمؤسس في بيئات مؤسسية، ولا تُعرضان كعميلين مباشرين لـ PIXEL & CODE.",
      en: "Pandora and Novartis represent the founder's professional experience in enterprise environments and are not presented as direct PIXEL & CODE clients.",
    },
  },
} satisfies Record<string, CapabilityContent>;

export function CapabilityPage({ locale, content }: { locale: Locale; content: CapabilityContent }) {
  const isAr = locale === "ar";

  return (
    <>
      <PageIntro eyebrow={content.eyebrow[locale]} title={content.title[locale]} copy={content.copy[locale]} />
      <section className="border-y border-line bg-surface py-20 sm:py-28">
        <div className="mx-auto w-[min(1200px,calc(100%-40px))]">
          <p className="text-[10px] uppercase tracking-[.15em] text-accent">{isAr ? "القدرات" : "Capabilities"}</p>
          <h2 className="mt-4 max-w-3xl text-[clamp(2rem,4vw,4rem)] font-semibold leading-tight text-ink">{content.sectionTitle[locale]}</h2>
          <div className="mt-10 grid border-t border-line md:grid-cols-2">
            {content.capabilities.map((item, index) => (
              <article key={item.title.en} className={`border-b border-line py-8 md:px-8 ${index % 2 === 0 ? "md:ps-0" : "md:border-s md:pe-0"}`}>
                <span className="text-[9px] uppercase tracking-[.14em] text-muted">0{index + 1}</span>
                <h3 className="mt-4 text-xl font-semibold text-ink">{item.title[locale]}</h3>
                <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted">{item.copy[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-canvas py-20 sm:py-24">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[.15em] text-accent">{isAr ? "الاستخدام العملي" : "Practical application"}</p>
            <h2 className="mt-4 text-3xl font-semibold text-ink">{content.applicationsTitle[locale]}</h2>
          </div>
          <div>
            <ul className="grid list-none gap-3 p-0 sm:grid-cols-2">
              {content.applications.map((item) => (
                <li key={item.en} className="flex min-h-16 items-center gap-3 rounded-lg border border-line bg-raised px-4 text-sm text-ink">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-accent-ink"><Icon name="check" /></span>
                  {item[locale]}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-s-2 border-accent ps-4 text-sm leading-7 text-muted">{content.note[locale]}</p>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
