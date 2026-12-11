import type { Locale } from "@/lib/i18n";
import type { SeoContent } from "@/lib/seo-types";

type LocalizedArticleMeta = {
  arTitle: string;
  arExcerpt: string;
  category: { ar: string; en: string };
  tone: "lime" | "cyan" | "orange" | "violet" | "pink" | "green";
};

export const articleMeta: Record<string, LocalizedArticleMeta> = {
  "beyond-the-chatbot-building-an-operations-platform-that-knows-when-to-stop": {
    arTitle: "ما بعد روبوت المحادثة: منصة تشغيل تعرف متى تتوقف",
    arExcerpt: "كيف تحوّل إمكانات الذكاء الاصطناعي إلى قيمة تشغيلية موثوقة مع حوكمة بشرية وأدوات واضحة.",
    category: { ar: "أنظمة ذكاء اصطناعي", en: "AI systems" },
    tone: "lime",
  },
  "your-ai-agent-is-running-but-can-you-trust-it": {
    arTitle: "وكيل الذكاء الاصطناعي يعمل… لكن هل يمكنك الوثوق بقراره؟",
    arExcerpt: "مختبر مفتوح المصدر يستخدم OpenTelemetry وJaeger للتمييز بين نجاح التنفيذ وصحة القرار.",
    category: { ar: "موثوقية AI", en: "AI reliability" },
    tone: "cyan",
  },
  "your-next-customer-onboarding-feature-might-be-a-button-verify-with-eu-wallet": {
    arTitle: "ميزة إعداد العميل القادمة قد تكون زراً واحداً: التحقق بمحفظة الاتحاد الأوروبي",
    arExcerpt: "كيف يمكن لهوية رقمية موثوقة أن تعيد تصميم رحلة العميل وتفتح منتجات رقمية جديدة.",
    category: { ar: "هوية رقمية", en: "Digital identity" },
    tone: "violet",
  },
  "your-business-has-five-systems-why-does-it-still-need-excel-to-make-a-decision": {
    arTitle: "لديك خمسة أنظمة… فلماذا ما زلت تحتاج Excel لاتخاذ قرار؟",
    arExcerpt: "الفرصة ليست في لوحة تحكم أخرى، بل في ربط القرارات التي تسقط بين الأنظمة الحالية.",
    category: { ar: "تحول رقمي", en: "Digital strategy" },
    tone: "orange",
  },
  "your-e-commerce-platform-has-a-website-but-can-an-ai-agent-understand-it": {
    arTitle: "لدى متجرك موقع… لكن هل يستطيع وكيل AI فهمه؟",
    arExcerpt: "من JSON-LD إلى واجهات API المصممة للأجهزة: دليل هندسي لتجارة جاهزة للإنسان والوكيل.",
    category: { ar: "تجارة إلكترونية", en: "E-commerce" },
    tone: "pink",
  },
  "the-invisible-software-company": {
    arTitle: "شركة البرمجيات غير المرئية",
    arExcerpt: "لماذا قد يكون قادة السوق القادمون شركات لا يدرك عملاؤها أنهم يستخدمون منتجاتها؟",
    category: { ar: "استراتيجية المنتج", en: "Product strategy" },
    tone: "green",
  },
  "the-next-ai-opportunity-is-not-another-chatbot-it-is-the-work-that-continues-after-everyon": {
    arTitle: "فرصة الذكاء الاصطناعي القادمة ليست روبوت محادثة آخر، بل العمل الذي يستمر بعد انتهاء اليوم",
    arExcerpt: "كيف تبدأ وكلاء AI في استمرار العمل وتنفيذ المهام التشغيلية بصورة أكثر واقعية.",
    category: { ar: "وكلاء AI", en: "AI agents" },
    tone: "lime",
  },
  "what-if-talking-becomes-the-new-user-interface": {
    arTitle: "ماذا لو أصبح الكلام واجهة المستخدم الجديدة؟",
    arExcerpt: "كيف يتغير تصميم المنتجات والخدمة عندما تصبح المحادثة هي طريقة التفاعل الأساسية.",
    category: { ar: "تجربة المستخدم", en: "Experience design" },
    tone: "cyan",
  },
  "what-happens-to-websites-and-mobile-apps-when-ai-becomes-the-interface": {
    arTitle: "ماذا يحدث للمواقع وتطبيقات الهاتف عندما يصبح AI هو الواجهة؟",
    arExcerpt: "لماذا تحتاج المنتجات إلى بيانات منظمة وواجهات قابلة للتنفيذ عندما يصبح الوكيل هو نقطة البداية.",
    category: { ar: "هندسة المنتج", en: "Product engineering" },
    tone: "violet",
  },
};

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] };

export type Article = {
  slug: string;
  title: { ar: string; en: string };
  url: string;
  publishedAt: string;
  coverUrl: string | null;
  localCover: string;
  excerpt: { ar: string; en: string };
  category: { ar: string; en: string };
  tone: "lime" | "cyan" | "orange" | "violet" | "pink" | "green";
  seo?: SeoContent;
  readingMinutes: number;
  blocks: ArticleBlock[];
};

export function articleCategory(locale: Locale, article: Article) {
  return article.category[locale];
}

export function localizedArticleTitle(locale: Locale, article: Article) {
  return article.title[locale];
}

export function localizedArticleExcerpt(locale: Locale, article: Article) {
  return article.excerpt[locale];
}
