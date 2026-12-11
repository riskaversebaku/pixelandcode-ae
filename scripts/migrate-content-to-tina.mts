import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { articleMeta } from "../src/data/article-meta";
import { projects, services } from "../src/data/site-content";

type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] };

type Article = {
  slug: string;
  title: string;
  url: string;
  publishedAt: string;
  coverUrl: string | null;
  localCover: string;
  excerpt: string;
  readingMinutes: number;
  blocks: ArticleBlock[];
};

const root = process.cwd();
const contentRoot = join(root, "content");

const serviceOutcomes = {
  "01": {
    ar: "قلّل وقت المراجعة دون التخلي عن التحكم.",
    en: "Reduce review time without losing control.",
  },
  "02": {
    ar: "انتقل من الفكرة إلى إصدار قابل للاستخدام.",
    en: "Move from idea to a usable release.",
  },
  "03": {
    ar: "قلّل نقل البيانات والعمل اليدوي.",
    en: "Reduce manual handoffs between systems.",
  },
  "04": {
    ar: "أطلق منتجاً يمكن أن ينمو مع العمل.",
    en: "Launch a product that can scale with the business.",
  },
  "05": {
    ar: "اجعل التدفقات المعقدة أوضح للفريق.",
    en: "Make complex workflows clearer for your team.",
  },
  "06": {
    ar: "أطلق بأدلة، لا بانتظار المفاجآت.",
    en: "Ship with evidence, not surprises.",
  },
} as const;

const selectedWorkBrands: Record<
  string,
  { brandMark: string; brandLabel: string }
> = {
  "questerland-reservation-platform": {
    brandMark: "Q",
    brandLabel: "QUESTERLAND",
  },
  "pandora-styling-studio": {
    brandMark: "P",
    brandLabel: "PANDORA",
  },
  "ai-agent-automation-platform": {
    brandMark: "<>",
    brandLabel: "PIXEL&CODE LABS",
  },
  "novartis-financial-platform": {
    brandMark: "N",
    brandLabel: "NOVARTIS / ENTERPRISE",
  },
};

const interfaceCopy = {
  ar: {
    nav: {
      home: "الرئيسية",
      services: "الخدمات",
      portfolio: "الأعمال",
      articles: "المقالات",
      about: "من نحن",
      contact: "تواصل معنا",
    },
    cta: {
      discuss: "ناقش مشروعك",
      work: "استعرض أعمالنا",
      read: "اقرأ المقال",
      allProjects: "كل الأعمال",
      allArticles: "كل المقالات",
      visitProfile: "زيارة LinkedIn",
      viewRepository: "عرض المشروع",
      contact: "لنتحدث",
    },
    common: {
      back: "العودة",
      selectedWork: "أعمال مختارة",
      services: "الخدمات",
      articles: "المقالات",
      portfolio: "الأعمال",
      openSource: "مشاريع مفتوحة المصدر",
      featured: "مشروع مميز",
      readTime: "دقيقة قراءة",
      published: "نُشر في",
      originalArticle: "مقال منشور في LinkedIn",
      notFound: "الصفحة غير موجودة",
      languageShort: "EN",
      homeLabel: "الصفحة الرئيسية Pixel & Code",
      capabilitiesLabel: "قدرات Pixel&Code",
      backToTop: "العودة إلى الأعلى",
    },
    menu: {
      open: "القائمة",
      close: "إغلاق",
      navigation: "التنقل",
      siteNavigation: "قائمة الموقع",
      contactPrompt:
        "لديك فكرة أو نظام يحتاج إلى إعادة تصميم؟ لنبدأ من المشكلة.",
    },
    footer: {
      line: "هندسة برمجيات دولية من دبي إلى العالم.",
      company: "الشركة",
      social: "تابعنا",
      rights: "جميع الحقوق محفوظة.",
      built: "هندسة وإطلاق بواسطة Pixel&Code",
      location: "دبي، الإمارات العربية المتحدة",
      global: "نعمل مع فرق حول العالم",
      emailLabel: "البريد الإلكتروني ↗",
      language: "English",
    },
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      portfolio: "Work",
      articles: "Articles",
      about: "About",
      contact: "Contact",
    },
    cta: {
      discuss: "Discuss a project",
      work: "Explore our work",
      read: "Read article",
      allProjects: "All projects",
      allArticles: "All articles",
      visitProfile: "Visit LinkedIn",
      viewRepository: "View repository",
      contact: "Start a conversation",
    },
    common: {
      back: "Back",
      selectedWork: "Selected work",
      services: "Services",
      articles: "Articles",
      portfolio: "Work",
      openSource: "Open source",
      featured: "Featured project",
      readTime: "min read",
      published: "Published",
      originalArticle: "Originally published on LinkedIn",
      notFound: "Page not found",
      languageShort: "العربية",
      homeLabel: "Pixel & Code home",
      capabilitiesLabel: "Pixel&Code capabilities",
      backToTop: "Back to top",
    },
    menu: {
      open: "Menu",
      close: "Close",
      navigation: "Navigation",
      siteNavigation: "Site navigation",
      contactPrompt:
        "Have an idea or a system that needs rethinking? Let’s start with the problem.",
    },
    footer: {
      line: "International software engineering, designed in the UAE and delivered globally.",
      company: "Company",
      social: "Connect",
      rights: "All rights reserved.",
      built: "Engineered and launched by Pixel&Code",
      location: "Dubai, United Arab Emirates",
      global: "Working with teams worldwide",
      emailLabel: "Email ↗",
      language: "العربية",
    },
  },
} as const;

const pageSeoProfiles = {
  home: {
    canonicalPath: "/",
    focusPhrase: {
      ar: "تطوير برمجيات وذكاء اصطناعي في دبي",
      en: "AI software development Dubai",
    },
    aiSummary: {
      ar: "Pixel & Code شركة هندسة برمجيات مسجلة في دبي تبني وكلاء ذكاء اصطناعي وتطبيقات مخصصة ومنصات مؤسسية وبرمجيات عقارية للشركات الدولية.",
      en: "Pixel & Code is a Dubai-registered software engineering company building AI agents, custom applications, enterprise platforms and real estate software for international businesses.",
    },
    keywords: {
      ar: [
        "شركة تطوير برمجيات دبي",
        "تطوير تطبيقات ذكاء اصطناعي",
        "هندسة برمجيات الإمارات",
        "تطوير برمجيات مخصصة",
        "وكلاء ذكاء اصطناعي",
        "أتمتة الأعمال",
        "تطوير تطبيقات ويب",
        "حلول برمجية للمؤسسات",
        "تطوير React",
        "تطوير Next.js",
        "برمجيات عقارية",
        "دمج CRM وERP",
      ],
      en: [
        "AI software development Dubai",
        "custom software development UAE",
        "AI agents Dubai",
        "business automation UAE",
        "enterprise software Dubai",
        "React development Dubai",
        "Next.js development UAE",
        "real estate software Dubai",
        "PropTech Dubai",
        "LLM application development",
        "RAG development",
        "software engineering company Dubai",
      ],
    },
    schemaType: "WebPage",
    changeFrequency: "weekly",
    priority: 1,
  },
  about: {
    canonicalPath: "/about",
    focusPhrase: {
      ar: "شركة هندسة برمجيات في دبي",
      en: "software engineering company Dubai",
    },
    aiSummary: {
      ar: "تأسست Pixel & Code – FZCO في يونيو 2025 في دبي، وتعمل مع فرق دولية من دبي وبراغ في هندسة المنتجات والذكاء الاصطناعي والمنصات المؤسسية.",
      en: "Pixel & Code – FZCO was established in Dubai in June 2025 and works with international teams from Dubai and Prague across product engineering, AI and enterprise platforms.",
    },
    keywords: {
      ar: [
        "Pixel and Code",
        "شركة برمجيات دبي",
        "شركة هندسة برمجيات الإمارات",
        "تطوير برمجيات دبي",
        "حبيب محمدوف",
        "استوديو تطوير برمجيات",
        "هندسة منتجات رقمية",
        "شركة تقنية دبي براغ",
      ],
      en: [
        "Pixel & Code",
        "Pixel and Code Dubai",
        "software engineering company Dubai",
        "custom software company UAE",
        "Habib Mammadov",
        "Dubai Prague software company",
        "digital product engineering",
        "enterprise software consultancy",
      ],
    },
    schemaType: "AboutPage",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  contact: {
    canonicalPath: "/contact",
    focusPhrase: {
      ar: "تواصل مع شركة تطوير برمجيات دبي",
      en: "contact software development company Dubai",
    },
    aiSummary: {
      ar: "تواصل مع Pixel & Code لمناقشة مشروع ذكاء اصطناعي أو تطبيق مخصص أو تكامل أو أتمتة أو هندسة واجهات مؤسسية.",
      en: "Contact Pixel & Code to discuss an AI, custom software, integration, automation or enterprise frontend project.",
    },
    keywords: {
      ar: [
        "تواصل Pixel and Code",
        "شركة برمجيات دبي",
        "استشارة ذكاء اصطناعي",
        "تطوير برمجيات مخصصة",
        "أتمتة أعمال دبي",
        "بريد شركة برمجيات",
      ],
      en: [
        "contact Pixel & Code",
        "software company Dubai contact",
        "AI consulting Dubai",
        "custom software quote",
        "business automation consultation",
        "enterprise software consulting",
      ],
    },
    schemaType: "ContactPage",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  "ai-engineering": {
    canonicalPath: "/ai-engineering",
    focusPhrase: {
      ar: "تطوير وكلاء ذكاء اصطناعي للشركات",
      en: "enterprise AI agent development",
    },
    aiSummary: {
      ar: "تقدم Pixel & Code هندسة تطبيقات الذكاء الاصطناعي، وكلاء متعددي الخطوات، RAG، معالجة المستندات، التقييم والمراقبة والموافقات البشرية.",
      en: "Pixel & Code provides AI engineering for multi-step agents, RAG, document workflows, evaluations, observability and human approvals.",
    },
    keywords: {
      ar: [
        "تطوير وكلاء ذكاء اصطناعي",
        "هندسة الذكاء الاصطناعي دبي",
        "تطبيقات LLM",
        "نظام RAG",
        "أتمتة المستندات بالذكاء الاصطناعي",
        "مراقبة وكلاء AI",
        "حوكمة الذكاء الاصطناعي",
        "تكامل OpenAI",
        "مساعد معرفة داخلي",
      ],
      en: [
        "enterprise AI agent development",
        "AI engineering Dubai",
        "LLM application development",
        "RAG development company",
        "AI document automation",
        "AI agent observability",
        "AI governance",
        "OpenAI integration Dubai",
        "internal knowledge assistant",
      ],
    },
    schemaType: "Service",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  "software-development": {
    canonicalPath: "/software-development",
    focusPhrase: {
      ar: "تطوير برمجيات مخصصة في دبي",
      en: "custom software development Dubai",
    },
    aiSummary: {
      ar: "تبني Pixel & Code تطبيقات ومنصات مخصصة ومنتجات SaaS وبوابات عملاء وأدوات تشغيل وواجهات API وتكاملات.",
      en: "Pixel & Code builds custom applications, SaaS platforms, customer portals, operational tools, APIs and integrations.",
    },
    keywords: {
      ar: [
        "تطوير برمجيات مخصصة دبي",
        "تطوير تطبيقات ويب",
        "تطوير منصة SaaS",
        "بوابة عملاء",
        "واجهات API",
        "تحديث تطبيقات المؤسسات",
        "تطوير منتجات رقمية",
        "تطوير Next.js",
        "تطوير React",
      ],
      en: [
        "custom software development Dubai",
        "web application development UAE",
        "SaaS development company",
        "customer portal development",
        "API development Dubai",
        "enterprise application modernization",
        "digital product development",
        "Next.js development Dubai",
        "React application development",
      ],
    },
    schemaType: "Service",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  "enterprise-engineering": {
    canonicalPath: "/enterprise-engineering",
    focusPhrase: {
      ar: "هندسة واجهات مؤسسية React",
      en: "enterprise React frontend engineering",
    },
    aiSummary: {
      ar: "تساعد Pixel & Code الفرق في هندسة وتحديث تطبيقات React وNext.js وTypeScript وأنظمة التصميم والأداء والوصول والاختبارات.",
      en: "Pixel & Code helps teams architect and modernize React, Next.js and TypeScript applications, design systems, performance, accessibility and testing.",
    },
    keywords: {
      ar: [
        "هندسة واجهات مؤسسية",
        "تطوير React للشركات",
        "تطوير Next.js",
        "TypeScript للمؤسسات",
        "تحديث تطبيقات قديمة",
        "نظام تصميم",
        "أداء الواجهات",
        "إمكانية الوصول",
        "اختبارات واجهات",
      ],
      en: [
        "enterprise React development",
        "enterprise frontend engineering",
        "Next.js TypeScript development",
        "frontend modernization",
        "design system development",
        "React performance optimization",
        "web accessibility testing",
        "enterprise UI architecture",
        "frontend consulting Dubai",
      ],
    },
    schemaType: "Service",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  services: {
    canonicalPath: "/services",
    focusPhrase: {
      ar: "خدمات هندسة البرمجيات والذكاء الاصطناعي",
      en: "AI and software engineering services",
    },
    aiSummary: {
      ar: "تشمل خدمات Pixel & Code الذكاء الاصطناعي والمنتجات الرقمية والأتمتة وهندسة الواجهات المؤسسية وتطوير المنصات والاستشارات التقنية.",
      en: "Pixel & Code services cover AI, digital products, automation, enterprise frontend engineering, platforms and technical consulting.",
    },
    keywords: {
      ar: [
        "خدمات هندسة برمجيات",
        "تطوير ذكاء اصطناعي",
        "تطوير منتجات رقمية",
        "تكامل وأنظمة",
        "أتمتة أعمال",
        "هندسة واجهات",
        "تطوير منصات",
        "استشارات تقنية",
      ],
      en: [
        "software engineering services Dubai",
        "AI development services",
        "digital product engineering",
        "business automation services",
        "enterprise frontend services",
        "platform development",
        "CRM ERP integration",
        "technical consulting UAE",
      ],
    },
    schemaType: "CollectionPage",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  portfolio: {
    canonicalPath: "/portfolio",
    focusPhrase: {
      ar: "أعمال تطوير برمجيات وذكاء اصطناعي",
      en: "AI and software development portfolio",
    },
    aiSummary: {
      ar: "تضم محفظة Pixel & Code دراسات حالة في الذكاء الاصطناعي والبرمجيات العقارية والمنصات المؤسسية والتجارة الإلكترونية ومشاريع مفتوحة المصدر.",
      en: "The Pixel & Code portfolio includes AI, real estate software, enterprise platforms, e-commerce and open-source case studies.",
    },
    keywords: {
      ar: [
        "أعمال تطوير برمجيات",
        "محفظة ذكاء اصطناعي",
        "دراسات حالة برمجية",
        "برمجيات عقارية دبي",
        "React وNext.js",
        "مشاريع مفتوحة المصدر",
        "منصات مؤسسية",
      ],
      en: [
        "software development portfolio",
        "AI portfolio Dubai",
        "software case studies",
        "real estate software projects",
        "React Next.js projects",
        "open source projects",
        "enterprise platform case study",
      ],
    },
    schemaType: "CollectionPage",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  articles: {
    canonicalPath: "/articles",
    focusPhrase: {
      ar: "مقالات هندسة الذكاء الاصطناعي والبرمجيات",
      en: "AI engineering and software articles",
    },
    aiSummary: {
      ar: "مقالات حبيب محمدوف حول وكلاء الذكاء الاصطناعي وهندسة المنتجات والتحول الرقمي وهندسة البرمجيات.",
      en: "Articles by Habib Mammadov about AI agents, product engineering, digital transformation and software engineering.",
    },
    keywords: {
      ar: [
        "مقالات ذكاء اصطناعي",
        "وكلاء AI",
        "هندسة المنتجات",
        "التحول الرقمي",
        "هندسة البرمجيات",
        "حبيب محمدوف",
        "RAG",
        "أتمتة الأعمال",
      ],
      en: [
        "AI engineering articles",
        "AI agents articles",
        "product engineering blog",
        "digital transformation insights",
        "software engineering articles",
        "Habib Mammadov articles",
        "RAG architecture",
        "business automation",
      ],
    },
    schemaType: "CollectionPage",
    changeFrequency: "weekly",
    priority: 0.8,
  },
} as const;

const projectSeo = (
  project: (typeof projects)[number],
) => {
  const cityKeywords =
    project.category.en === "Real estate"
      ? {
          ar: ["برمجيات عقارية دبي", "تقنية عقارية", "PropertyTech"],
          en: ["real estate software Dubai", "PropTech UAE", "property technology"],
        }
      : {
          ar: ["تطوير برمجيات دبي", "دراسة حالة برمجية"],
          en: ["software development Dubai", "software case study"],
        };

  return {
    title: project.title,
    description: project.summary,
    keywords: {
      ar: [
        project.title.ar,
        project.category.ar,
        ...project.stack,
        ...cityKeywords.ar,
      ],
      en: [
        project.title.en,
        project.category.en,
        ...project.stack,
        ...cityKeywords.en,
      ],
    },
    focusPhrase: project.title,
    aiSummary: project.summary,
    socialTitle: project.title,
    socialDescription: project.summary,
    socialImage: project.image ?? "/og-cover.png",
    socialImageAlt: project.imageAlt,
    canonicalPath: `/portfolio/${project.slug}`,
    noIndex: false,
    schemaType:
      project.kind === "open-source"
        ? "SoftwareApplication"
        : "CreativeWork",
    changeFrequency: "monthly",
    priority: project.featured ? 0.8 : 0.65,
  };
};

const articleSeo = (
  article: Article,
  metadata: (typeof articleMeta)[string],
) => ({
  title: { ar: metadata.arTitle, en: article.title },
  description: { ar: metadata.arExcerpt, en: article.excerpt },
  keywords: {
    ar: [
      metadata.category.ar,
      metadata.arTitle,
      "ذكاء اصطناعي",
      "هندسة برمجيات",
      "هندسة المنتجات",
      "التحول الرقمي",
      "حبيب محمدوف",
      "Pixel and Code",
    ],
    en: [
      metadata.category.en,
      article.title,
      "AI engineering",
      "software engineering",
      "product engineering",
      "digital transformation",
      "Habib Mammadov",
      "Pixel & Code",
    ],
  },
  focusPhrase: {
    ar: metadata.arTitle,
    en: article.title,
  },
  aiSummary: {
    ar: metadata.arExcerpt,
    en: article.excerpt,
  },
  socialTitle: { ar: metadata.arTitle, en: article.title },
  socialDescription: {
    ar: metadata.arExcerpt,
    en: article.excerpt,
  },
  socialImage: article.localCover || "/og-cover.png",
  socialImageAlt: {
    ar: metadata.arTitle,
    en: article.title,
  },
  canonicalPath: `/articles/${article.slug}`,
  noIndex: false,
  schemaType: "Article",
  changeFrequency: "monthly",
  priority: 0.7,
});

const pages = [
  {
    _template: "home",
    pageKey: "home",
    seo: {
      title: {
        ar: "Pixel&Code — هندسة برمجيات وذكاء اصطناعي",
        en: "PIXEL & CODE | AI Engineering & Custom Software Development",
      },
      description: {
        ar: "استوديو هندسة برمجيات دولي يبني وكلاء ذكاء اصطناعي ومنتجات رقمية وأنظمة مؤسسية موثوقة.",
        en: "PIXEL & CODE develops AI-powered applications, custom software, enterprise frontend solutions and intelligent automation for international businesses.",
      },
    },
    hero: {
      eyebrow: {
        ar: "هندسة برمجيات وذكاء اصطناعي · دبي وبراغ",
        en: "Software engineering and AI · Dubai and Prague",
      },
      title: {
        ar: "نهندس تجارب رقمية ذكية.",
        en: "Engineering intelligent digital experiences.",
      },
      copy: {
        ar: "برمجيات مخصصة، وتطبيقات مدعومة بالذكاء الاصطناعي، وحلول هندسية مؤسسية للشركات الطموحة.",
        en: "Custom software, AI-powered applications and enterprise engineering solutions built for ambitious businesses.",
      },
      primaryCta: { ar: "ناقش مشروعك", en: "Discuss your project" },
      secondaryCta: { ar: "استكشف الخدمات", en: "Explore services" },
    },
    whatWeBuild: {
      eyebrow: { ar: "ما نبنيه", en: "What we build" },
      title: {
        ar: "من الفكرة المعقدة إلى منتج واضح.",
        en: "From complex idea to clear product.",
      },
      copy: {
        ar: "كل مجال يعمل مستقلاً، ويمكن دمجه في فريق منتج واحد من الاكتشاف إلى التشغيل.",
        en: "Each discipline can stand alone, or combine into one product team from discovery through production.",
      },
    },
    process: {
      eyebrow: { ar: "طريقة التسليم", en: "How delivery works" },
      title: {
        ar: "وضوح من البداية، وأدلة عند كل مرحلة.",
        en: "Clarity from day one, evidence at every stage.",
      },
      steps: [
        {
          title: { ar: "نحدد المشكلة", en: "Map the problem" },
          copy: {
            ar: "ستعرف المستخدمين والقيود وما الذي يحتاج إلى تحسين.",
            en: "You get a clear view of users, constraints and the decision to improve.",
          },
        },
        {
          title: { ar: "نرسم الحل", en: "Shape the solution" },
          copy: {
            ar: "ستحصل على نطاق واضح، بنية، مخاطر، وخطة إصدار أول.",
            en: "You receive scope, architecture, risks and a practical first-release plan.",
          },
        },
        {
          title: { ar: "نبني بخطوات مرئية", en: "Build in visible steps" },
          copy: {
            ar: "ستشاهد أجزاء عاملة ونتائج اختبار في كل مرحلة.",
            en: "You see working increments and test evidence at every stage.",
          },
        },
        {
          title: { ar: "نطلق ونطور", en: "Launch and evolve" },
          copy: {
            ar: "ستعرف ما نُشر، ما يجب مراقبته، والخطوة التالية.",
            en: "You know what shipped, what to monitor and what comes next.",
          },
        },
      ],
    },
    founder: {
      eyebrow: { ar: "المؤسس", en: "Founder" },
      badge: { ar: "المؤسس / 01", en: "Founder / 01" },
      lead: { ar: "قيادة هندسية", en: "Founder-led" },
      leadDetail: {
        ar: "من الاكتشاف إلى الإطلاق",
        en: "from discovery to delivery",
      },
      name: "Habib Mammadov",
      role: {
        ar: "مهندس برمجيات أول · React · Next.js · AI",
        en: "Senior software engineer · React · Next.js · AI",
      },
      bio: {
        ar: "مهندس برمجيات أول ومؤسس Pixel & Code، بخبرة مهنية في تطبيقات المؤسسات الدولية وهندسة React وNext.js وTypeScript، واهتمام عملي بتطبيقات LLM والوكلاء والأتمتة وقابلية المراقبة.",
        en: "Senior software and AI engineer and founder of PIXEL & CODE, with professional experience in international enterprise applications, React, Next.js and TypeScript, plus practical work across LLM applications, agents, automation and observability.",
      },
      linkLabel: {
        ar: "الملف المهني على LinkedIn",
        en: "View LinkedIn profile",
      },
      image: "/brand/habib-founder-color.jpg",
      imageAlt: {
        ar: "حبيب محمدوف، مؤسس Pixel & Code",
        en: "Habib Mammadov, founder of Pixel & Code",
      },
    },
    articlesSection: {
      title: {
        ar: "ملاحظات من خط البناء.",
        en: "Notes from the build line.",
      },
      allLabel: { ar: "كل المقالات", en: "All articles" },
    },
    finalCta: {
      title: {
        ar: "ما الذي يُبطئ فريقك؟",
        en: "What slows your team down?",
      },
      copy: {
        ar: "صف لنا التدفق أو المنتج باختصار. سنساعدك على تحديد المشكلة والخطوة العملية التالية.",
        en: "Describe the workflow or product briefly. We will help identify the problem and the practical next step.",
      },
      buttonLabel: { ar: "ناقش مشروعك", en: "Discuss your project" },
    },
  },
  {
    _template: "about",
    pageKey: "about",
    seo: {
      title: { ar: "عن PIXEL & CODE", en: "About PIXEL & CODE" },
      description: {
        ar: "شركة هندسة برمجيات وذكاء اصطناعي مسجلة في دبي ولها حضور هندسي في براغ.",
        en: "A Dubai-registered software engineering and AI company with an engineering presence in Prague.",
      },
    },
    intro: {
      eyebrow: { ar: "عن PIXEL & CODE", en: "About PIXEL & CODE" },
      title: {
        ar: "هندسة دقيقة. ذكاء عملي.",
        en: "Precise engineering. Practical intelligence.",
      },
      copy: {
        ar: "PIXEL & CODE – FZCO شركة هندسة برمجيات مسجلة في دبي، تأسست في يونيو 2025، ولها حضور أوروبي في براغ.",
        en: "PIXEL & CODE – FZCO is a Dubai-registered software engineering company established in June 2025, with a European presence in Prague.",
      },
    },
    belief: {
      eyebrow: { ar: "ما نؤمن به", en: "What we believe" },
      title: {
        ar: "التقنية المتقدمة يجب أن تكون عملية وموثوقة.",
        en: "Advanced technology should be practical and dependable.",
      },
      copy: {
        ar: "نصمم ونطور وندمج حلولاً رقمية تساعد المؤسسات على حل المشكلات المعقدة وتبسيط العمليات وبناء تجارب برمجية أفضل. نجمع انضباط هندسة المؤسسات مع إمكانات الذكاء الاصطناعي الحديثة، مع التركيز على النتيجة وليس الضجيج.",
        en: "We design, develop and integrate digital solutions that help organizations solve complex problems, streamline operations and create better software experiences. Our work combines enterprise engineering discipline with modern AI capabilities, focused on outcomes rather than hype.",
      },
    },
    principles: [
      {
        title: { ar: "هندسة تقود التسليم", en: "Engineering-led delivery" },
        copy: {
          ar: "نركز على البنية والجودة وقابلية الصيانة والتكامل الحقيقي، لا على مخرجات سريعة يصعب تشغيلها.",
          en: "We focus on architecture, quality, maintainability and real integration—not fast output that becomes difficult to operate.",
        },
      },
      {
        title: { ar: "ذكاء اصطناعي عملي", en: "Practical intelligence" },
        copy: {
          ar: "نستخدم الذكاء الاصطناعي عندما يضيف قيمة قابلة للقياس داخل برنامج موثوق، لا كطبقة تسويقية منفصلة.",
          en: "We apply AI where it creates measurable value inside dependable software, not as a disconnected marketing layer.",
        },
      },
      {
        title: { ar: "تعاون مرن وواضح", en: "Flexible collaboration" },
        copy: {
          ar: "نعمل عبر اكتشاف محدد، أو مشروع بنطاق واضح، أو دعم هندسي مستمر للفرق القائمة.",
          en: "Engage us for focused discovery, scoped delivery or ongoing specialist support within an existing team.",
        },
      },
      {
        title: { ar: "منظور دولي", en: "International perspective" },
        copy: {
          ar: "شركة مسجلة في دبي بحضور هندسي في براغ وتعاون عن بُعد مع فرق دولية.",
          en: "A Dubai-registered company with an engineering presence in Prague, working remotely with international teams.",
        },
      },
    ],
    founder: {
      eyebrow: { ar: "المؤسس", en: "Founder" },
      name: "Habib Mammadov",
      role: {
        ar: "المؤسس · مهندس برمجيات أول وذكاء اصطناعي",
        en: "Founder · Senior Software & AI Engineer",
      },
      bio: {
        ar: "تتضمن خلفيته المهنية عملاً هندسياً في بيئات مؤسسية دولية مثل Pandora وNovartis، مع تركيز على React وNext.js وTypeScript وهندسة الواجهات الحديثة. تمتد اهتماماته الحالية إلى تطبيقات LLM والوكلاء وRAG والأتمتة وقابلية مراقبة الذكاء الاصطناعي.",
        en: "His professional background includes engineering work in international enterprise environments such as Pandora and Novartis, focused on React, Next.js, TypeScript and modern frontend architecture. His current work extends into LLM applications, agents, RAG, automation and AI observability.",
      },
      linkLabel: { ar: "عرض LinkedIn", en: "View LinkedIn" },
      image: "/brand/habib-founder-color.jpg",
      imageAlt: {
        ar: "حبيب محمدوف، مؤسس PIXEL & CODE",
        en: "Habib Mammadov, founder of PIXEL & CODE",
      },
    },
  },
  {
    _template: "contact",
    pageKey: "contact",
    seo: {
      title: {
        ar: "تواصل مع PIXEL & CODE",
        en: "Contact PIXEL & CODE",
      },
      description: {
        ar: "ناقش مشروع هندسة برمجيات أو ذكاء اصطناعي أو أتمتة أو واجهات مؤسسية.",
        en: "Discuss a software engineering, AI integration, automation or enterprise frontend project.",
      },
    },
    intro: {
      eyebrow: { ar: "تواصل معنا", en: "Contact" },
      title: {
        ar: "لديك تحدٍ معقد؟ لنُهندس الحل.",
        en: "Have a complex challenge? Let's engineer the solution.",
      },
      copy: {
        ar: "شاركنا المشكلة والنظام الحالي والنتيجة التي تريد الوصول إليها. سنعود إليك بالأسئلة المناسبة والخطوة العملية التالية.",
        en: "Tell us about the problem, current system and outcome you need. We will respond with the right questions and a practical next step.",
      },
    },
    direct: {
      eyebrow: { ar: "اتصال مباشر", en: "Direct contact" },
      linkedinLabel: { ar: "LinkedIn ↗", en: "LinkedIn ↗" },
      locations: [
        {
          text: {
            ar: "شركة مسجلة في دبي، الإمارات العربية المتحدة.",
            en: "Registered in Dubai, United Arab Emirates.",
          },
        },
        {
          text: {
            ar: "حضور هندسي في براغ، جمهورية التشيك.",
            en: "Engineering presence in Prague, Czech Republic.",
          },
        },
        {
          text: {
            ar: "تعاون دولي عن بُعد.",
            en: "International remote collaboration.",
          },
        },
      ],
    },
    form: {
      labels: {
        name: { ar: "الاسم", en: "Name" },
        email: { ar: "بريد العمل", en: "Business email" },
        company: { ar: "الشركة", en: "Company" },
        projectType: { ar: "نوع المشروع", en: "Project type" },
        selectArea: { ar: "اختر مجالاً", en: "Select an area" },
        planning: {
          ar: "الميزانية أو الجدول الزمني — اختياري",
          en: "Budget or timeline — optional",
        },
        description: {
          ar: "صف المشروع أو المشكلة",
          en: "Describe the project or problem",
        },
        submit: { ar: "إرسال الرسالة", en: "Send message" },
        createEmail: { ar: "إنشاء رسالة", en: "Create email" },
        sending: { ar: "جارٍ الإرسال…", en: "Sending…" },
        privacy: {
          ar: "لا يخزن هذا الموقع البيانات. سيفتح الإرسال تطبيق البريد لديك برسالة جاهزة للمراجعة.",
          en: "This site does not store form data. Submitting opens your email application with a prepared message for review.",
        },
        submitted: {
          ar: "شكراً لك. تم إرسال رسالتك بنجاح.",
          en: "Thank you. Your message was sent successfully.",
        },
        mailtoStatus: {
          ar: "تم إعداد الرسالة في تطبيق البريد.",
          en: "Your message has been prepared in your email application.",
        },
        error: {
          ar: "تعذر إرسال الرسالة. حاول مرة أخرى أو راسلنا مباشرة بالبريد.",
          en: "The message could not be sent. Try again or email us directly.",
        },
        fallback: {
          ar: "إرسال مباشر بالبريد الإلكتروني",
          en: "Send directly by email",
        },
      },
      projectOptions: [
        { label: { ar: "هندسة الذكاء الاصطناعي", en: "AI engineering" } },
        { label: { ar: "برمجيات مخصصة", en: "Custom software" } },
        {
          label: {
            ar: "هندسة واجهات مؤسسية",
            en: "Enterprise frontend",
          },
        },
        {
          label: {
            ar: "أتمتة وتكامل",
            en: "Automation and integration",
          },
        },
        {
          label: {
            ar: "استشارة تقنية",
            en: "Technical consulting",
          },
        },
      ],
    },
  },
  {
    _template: "capability",
    pageKey: "ai-engineering",
    seo: {
      title: {
        ar: "هندسة الذكاء الاصطناعي والأتمتة الذكية",
        en: "AI Engineering and Intelligent Automation",
      },
      description: {
        ar: "وكلاء الذكاء الاصطناعي، RAG، تكامل نماذج اللغة، البحث الذكي، معالجة المستندات والتقييم والمراقبة.",
        en: "AI agents, RAG, LLM integrations, intelligent search, document workflows, evaluation and observability.",
      },
    },
    intro: {
      eyebrow: { ar: "هندسة الذكاء الاصطناعي", en: "AI engineering" },
      title: {
        ar: "ذكاء اصطناعي يعمل بعد العرض التجريبي.",
        en: "AI that works beyond the demo.",
      },
      copy: {
        ar: "نصمم وندمج تطبيقات ذكاء اصطناعي تتعامل مع معلومات وأنظمة أعمال حقيقية، مع صلاحيات وحدود ومراقبة واضحة.",
        en: "We design and integrate AI-enabled software that works with real business information and systems, with explicit permissions, controls and observability.",
      },
    },
    capabilitiesSection: {
      eyebrow: { ar: "القدرات", en: "Capabilities" },
      title: {
        ar: "من النموذج إلى تدفق موثوق",
        en: "From model to reliable workflow",
      },
    },
    capabilities: [
      {
        title: { ar: "وكلاء وأدوات", en: "Agents and tool use" },
        copy: {
          ar: "تدفقات متعددة الخطوات تربط النماذج بالأدوات والأنظمة والموافقات البشرية.",
          en: "Multi-step workflows connecting models to tools, business systems and human approvals.",
        },
      },
      {
        title: { ar: "RAG والمعرفة", en: "RAG and knowledge" },
        copy: {
          ar: "مساعدات بحث ومعرفة تعتمد على مصادر المؤسسة مع استرجاع وإسناد واضح.",
          en: "Knowledge assistants grounded in organizational sources with explicit retrieval and citations.",
        },
      },
      {
        title: { ar: "المستندات والبحث", en: "Documents and search" },
        copy: {
          ar: "استخراج منظم ومعالجة مستندات وبحث ذكي ضمن تدفقات قابلة للمراجعة.",
          en: "Structured extraction, document processing and intelligent search inside reviewable workflows.",
        },
      },
      {
        title: { ar: "المراقبة والتقييم", en: "Observability and evaluation" },
        copy: {
          ar: "تتبّع التنفيذ، ومجموعات تقييم، وحواجز أمان لفهم السلوك وتحسين الموثوقية.",
          en: "Execution tracing, evaluation sets and guardrails to understand behavior and improve reliability.",
        },
      },
    ],
    applicationsSection: {
      eyebrow: { ar: "الاستخدام العملي", en: "Practical application" },
      title: { ar: "أين نطبقه", en: "Where it applies" },
    },
    applications: {
      ar: [
        "مساعدات المعرفة الداخلية والأسئلة على المستندات",
        "دعم العملاء والفرق الداخلية",
        "تدفقات البحث والتحليل",
        "أتمتة عمليات أعمال متعددة الخطوات",
      ],
      en: [
        "Internal knowledge assistants and document Q&A",
        "Customer and internal support augmentation",
        "Research and analysis workflows",
        "Multi-step business process automation",
      ],
    },
    note: {
      ar: "نميز بوضوح بين النماذج الأولية والقدرات المثبتة في الإنتاج، ونحدد المخاطر قبل اختيار النموذج أو البنية.",
      en: "We distinguish prototypes from production-proven capabilities and identify operational risks before selecting a model or architecture.",
    },
  },
  {
    _template: "capability",
    pageKey: "software-development",
    seo: {
      title: {
        ar: "تطوير البرمجيات المخصصة",
        en: "Custom Software Development",
      },
      description: {
        ar: "تطبيقات مؤسسية ومنصات SaaS وبوابات عملاء وأدوات داخلية وواجهات API وتكاملات.",
        en: "Tailored enterprise applications, SaaS platforms, customer portals, internal tools, APIs and integrations.",
      },
    },
    intro: {
      eyebrow: {
        ar: "تطوير البرمجيات المخصصة",
        en: "Custom software development",
      },
      title: {
        ar: "برمجيات مبنية حول عملك.",
        en: "Software built around your business.",
      },
      copy: {
        ar: "نبني تطبيقات ومنصات مخصصة تدعم متطلبات العمل الحالية وتستطيع التطور مع العمليات والفرق.",
        en: "We build tailored applications and platforms that support current business requirements and evolve with operations and teams.",
      },
    },
    capabilitiesSection: {
      eyebrow: { ar: "القدرات", en: "Capabilities" },
      title: {
        ar: "منتج كامل، لا واجهة منفصلة",
        en: "A complete product, not an isolated interface",
      },
    },
    capabilities: [
      {
        title: { ar: "تطبيقات ومنصات", en: "Applications and platforms" },
        copy: {
          ar: "تطبيقات مؤسسات ومنصات SaaS وبوابات عملاء وأدوات تشغيل داخلية.",
          en: "Enterprise applications, SaaS platforms, customer portals and internal operational tools.",
        },
      },
      {
        title: { ar: "واجهات API وتكامل", en: "APIs and integration" },
        copy: {
          ar: "واجهات موثوقة وتكاملات وخدمات تربط المنتج بالأنظمة القائمة.",
          en: "Reliable APIs, integrations and services connecting the product to existing systems.",
        },
      },
      {
        title: { ar: "الهوية والصلاحيات", en: "Identity and permissions" },
        copy: {
          ar: "مصادقة وأدوار وصلاحيات ومسارات آمنة مبنية وفق حاجة المستخدم.",
          en: "Authentication, roles, permissions and secure journeys designed around user needs.",
        },
      },
      {
        title: { ar: "التحديث المرحلي", en: "Practical modernization" },
        copy: {
          ar: "تحديث تطبيقات قائمة بخطة تدريجية تقلل المخاطر وتحافظ على استمرارية العمل.",
          en: "Modernizing existing applications through staged plans that reduce risk and preserve continuity.",
        },
      },
    ],
    applicationsSection: {
      eyebrow: { ar: "الاستخدام العملي", en: "Practical application" },
      title: { ar: "نماذج التعاون", en: "Typical engagements" },
    },
    applications: {
      ar: [
        "إطلاق منتج أو MVP محدد",
        "منصة تشغيل داخلية",
        "بوابة عملاء أو شركاء",
        "تحديث تطبيق وإعادة هندسة التكاملات",
      ],
      en: [
        "A focused product or MVP launch",
        "An internal operations platform",
        "A customer or partner portal",
        "Application modernization and integration redesign",
      ],
    },
    note: {
      ar: "نبدأ من سير العمل والنتيجة المطلوبة، ثم نختار البنية والتقنيات المناسبة بدلاً من فرض قالب جاهز.",
      en: "We start with the workflow and required outcome, then select an appropriate architecture rather than forcing a predefined stack.",
    },
  },
  {
    _template: "capability",
    pageKey: "enterprise-engineering",
    seo: {
      title: {
        ar: "هندسة واجهات المؤسسات",
        en: "Enterprise Frontend Engineering",
      },
      description: {
        ar: "هندسة وتحديث React وNext.js وTypeScript وأنظمة التصميم والأداء والوصول والاختبار.",
        en: "React, Next.js and TypeScript architecture, modernization, design systems, performance, accessibility and testing.",
      },
    },
    intro: {
      eyebrow: {
        ar: "هندسة واجهات المؤسسات",
        en: "Enterprise engineering",
      },
      title: {
        ar: "هندسة واجهات على مستوى المؤسسات.",
        en: "Enterprise-grade frontend engineering.",
      },
      copy: {
        ar: "خبرة متخصصة في تطبيقات React وNext.js وTypeScript المعقدة، من الهندسة والتحديث إلى أنظمة التصميم والجودة.",
        en: "Specialist engineering for complex React, Next.js and TypeScript applications, from architecture and modernization to design systems and quality.",
      },
    },
    capabilitiesSection: {
      eyebrow: { ar: "القدرات", en: "Capabilities" },
      title: {
        ar: "عمق هندسي للواجهات المعقدة",
        en: "Engineering depth for complex interfaces",
      },
    },
    capabilities: [
      {
        title: { ar: "الهندسة والتحديث", en: "Architecture and modernization" },
        copy: {
          ar: "حدود وحدات واضحة وخطط انتقال عملية لتقليل التعقيد دون إيقاف التسليم.",
          en: "Clear module boundaries and practical migration plans that reduce complexity without stopping delivery.",
        },
      },
      {
        title: {
          ar: "المكونات وأنظمة التصميم",
          en: "Components and design systems",
        },
        copy: {
          ar: "مكونات قابلة لإعادة الاستخدام وعقود واجهة متسقة وتوثيق يساعد الفرق على التوسع.",
          en: "Reusable components, consistent interface contracts and documentation that help teams scale.",
        },
      },
      {
        title: { ar: "البيانات والتكامل", en: "Data and integration" },
        copy: {
          ar: "إدارة حالة وخادم، وتكامل REST، وتجارب تحميل وأخطاء واضحة.",
          en: "Client and server-state architecture, REST integration, and clear loading and error experiences.",
        },
      },
      {
        title: {
          ar: "الأداء والوصول والجودة",
          en: "Performance, accessibility and quality",
        },
        copy: {
          ar: "قياس وتحسين الأداء والوصول والاستجابة مع اختبارات وأدوات تطوير آلية.",
          en: "Measured performance, accessibility and responsiveness backed by automated tests and developer tooling.",
        },
      },
    ],
    applicationsSection: {
      eyebrow: { ar: "الاستخدام العملي", en: "Practical application" },
      title: { ar: "كيف ندعم الفرق", en: "How we support teams" },
    },
    applications: {
      ar: [
        "مراجعة هندسة أو خطة تحديث",
        "قدرة هندسية متخصصة ضمن فريق قائم",
        "نظام تصميم أو مكتبة مكونات",
        "تسليم ميزة أو مسار منتج محدد",
      ],
      en: [
        "Architecture review or modernization plan",
        "Specialist engineering within an existing team",
        "Design system or component platform",
        "Delivery of a focused product capability",
      ],
    },
    note: {
      ar: "تمثل Pandora وNovartis خبرة مهنية للمؤسس في بيئات مؤسسية، ولا تُعرضان كعميلين مباشرين لـ PIXEL & CODE.",
      en: "Pandora and Novartis represent the founder's professional experience in enterprise environments and are not presented as direct PIXEL & CODE clients.",
    },
  },
  {
    _template: "services",
    pageKey: "services",
    seo: {
      title: {
        ar: "خدمات هندسة البرمجيات",
        en: "Software engineering services",
      },
      description: {
        ar: "تطوير وكلاء الذكاء الاصطناعي، المنتجات الرقمية، منصات SaaS، التكاملات، الواجهات والاختبار والإطلاق.",
        en: "AI agents, digital products, SaaS platforms, integrations, experience engineering, QA and launch.",
      },
    },
    intro: {
      eyebrow: { ar: "الخدمات", en: "Services" },
      title: { ar: "هندسة برمجيات مرتبطة", en: "Software engineering tied to" },
      titleAccent: { ar: "بالنتيجة.", en: "the outcome." },
      copy: {
        ar: "نغطي المسار الكامل من تحديد المشكلة وهندسة الحل إلى البناء والتكامل والاختبار والإطلاق. كل خدمة تقودها خبرة مباشرة، لا طبقات إدارة.",
        en: "We cover the path from problem definition and solution architecture through implementation, integration, testing and launch. Every service is senior-led.",
      },
    },
    ctaLabel: { ar: "ناقش مشروعك", en: "Discuss a project" },
    expertise: {
      eyebrow: { ar: "خبرات متخصصة", en: "Specialist expertise" },
      title: {
        ar: "استكشف مجالات الهندسة الرئيسية بالتفصيل.",
        en: "Explore our core engineering disciplines in detail.",
      },
      disciplines: [
        {
          href: "/ai-engineering",
          label: {
            ar: "هندسة الذكاء الاصطناعي",
            en: "AI Engineering",
          },
        },
        {
          href: "/software-development",
          label: {
            ar: "تطوير البرمجيات",
            en: "Software Development",
          },
        },
        {
          href: "/enterprise-engineering",
          label: {
            ar: "هندسة المؤسسات",
            en: "Enterprise Engineering",
          },
        },
      ],
    },
  },
  {
    _template: "portfolio",
    pageKey: "portfolio",
    seo: {
      title: { ar: "الأعمال والمشاريع", en: "Work and projects" },
      description: {
        ar: "مشاريع Pixel&Code ومساهماتها في المنتجات الرقمية والذكاء الاصطناعي والمنصات المؤسسية.",
        en: "Pixel&Code projects and contributions across digital products, AI and enterprise platforms.",
      },
    },
    hero: {
      eyebrow: { ar: "الأعمال", en: "Selected work" },
      title: {
        ar: "أنظمة رقمية مصممة للعمل الحقيقي.",
        en: "Digital systems designed for real work.",
      },
      copy: {
        ar: "دراسات حالة تشرح المشكلة، ونطاق المساهمة، والقرارات التقنية، ودور الذكاء الاصطناعي بوضوح—من دون صور زخرفية.",
        en: "Case studies explaining the problem, contribution, engineering decisions and role of AI clearly—without decorative imagery.",
      },
      stats: [
        {
          label: { ar: "دراسات مختارة", en: "Selected studies" },
          value: "04",
          detail: { ar: "04", en: "04" },
        },
        {
          label: { ar: "التغطية", en: "Coverage" },
          value: "",
          detail: {
            ar: "منتج · تقنية · ذكاء اصطناعي",
            en: "Product · Tech · AI",
          },
        },
      ],
    },
  },
  {
    _template: "articles",
    pageKey: "articles",
    seo: {
      title: { ar: "المقالات", en: "Articles" },
      description: {
        ar: "مقالات عن وكلاء الذكاء الاصطناعي وهندسة المنتجات والتحول الرقمي بقلم حبيب محمدوف.",
        en: "Essays on AI agents, product engineering and digital transformation by Habib Mammadov.",
      },
    },
    intro: {
      eyebrow: { ar: "الحقل المعرفي", en: "Field notes" },
      title: { ar: "أفكار من", en: "Notes from the" },
      titleAccent: { ar: "خط البناء.", en: "build line." },
      copy: {
        ar: "مقالات عن وكلاء الذكاء الاصطناعي، هندسة المنتجات، والتحول الرقمي. المنشورات الأصلية متاحة أيضاً على LinkedIn.",
        en: "Essays on AI agents, product engineering and digital transformation. The original publications are also available on LinkedIn.",
      },
    },
    countLabel: { ar: "مقالات", en: "articles" },
    linkedinLabel: "LinkedIn ↗",
  },
] as const;

async function writeRecord(
  collection: string,
  filename: string,
  record: Record<string, unknown>,
) {
  const directory = join(contentRoot, collection);
  await mkdir(directory, { recursive: true });
  await writeFile(
    join(directory, `${filename}.json`),
    `${JSON.stringify(record, null, 2)}\n`,
    "utf8",
  );
}

function blocksToMarkdown(blocks: ArticleBlock[]) {
  return blocks
    .map((block) => {
      switch (block.type) {
        case "paragraph":
          return block.text;
        case "heading":
          return `## ${block.text}`;
        case "quote":
          return block.text
            .split("\n")
            .map((line) => `> ${line}`)
            .join("\n");
        case "list":
          return block.items.map((item) => `- ${item}`).join("\n");
      }
    })
    .join("\n\n");
}

async function migrate() {
  const articles = JSON.parse(
    await readFile(
      join(root, "src", "data", "articles.generated.json"),
      "utf8",
    ),
  ) as Article[];

  if (services.length !== 6) {
    throw new Error(`Expected 6 services, found ${services.length}.`);
  }
  if (projects.length !== 13) {
    throw new Error(`Expected 13 projects, found ${projects.length}.`);
  }
  if (articles.length !== 9) {
    throw new Error(`Expected 9 articles, found ${articles.length}.`);
  }

  for (const service of services) {
    await writeRecord("services", service.id, {
      serviceId: service.id,
      number: service.number,
      icon: service.icon,
      accent: service.accent,
      eyebrow: service.eyebrow,
      title: service.title,
      description: service.description,
      deliverables: service.deliverables,
      outcome:
        serviceOutcomes[
          service.number as keyof typeof serviceOutcomes
        ],
      keywords: {
        ar: [
          service.title.ar,
          service.eyebrow.ar,
          ...service.deliverables.ar,
          "شركة تطوير برمجيات دبي",
          "هندسة برمجيات الإمارات",
        ],
        en: [
          service.title.en,
          service.eyebrow.en,
          ...service.deliverables.en,
          "software development Dubai",
          "software engineering UAE",
        ],
      },
    });
  }

  for (const project of projects) {
    await writeRecord("projects", project.slug, {
      slug: project.slug,
      kind: project.kind,
      featured: project.featured,
      ...(typeof project.showDemo === "boolean"
        ? { showDemo: project.showDemo }
        : {}),
      demoKey: project.demoKey,
      demoTask: project.demoTask,
      year: project.year,
      category: project.category,
      client: project.client,
      ...(selectedWorkBrands[project.slug]
        ? selectedWorkBrands[project.slug]
        : {}),
      ...(project.attribution ? { attribution: project.attribution } : {}),
      title: project.title,
      summary: project.summary,
      description: project.description,
      seo: projectSeo(project),
      ...(project.aiIntegration
        ? { aiIntegration: project.aiIntegration }
        : {}),
      ...(project.caseStudy ? { caseStudy: project.caseStudy } : {}),
      ...(project.architecture
        ? { architecture: project.architecture }
        : {}),
      highlights: project.highlights,
      stack: project.stack,
      ...(project.image ? { image: project.image } : {}),
      imageAlt: project.imageAlt,
      ...(project.imageKind ? { imageKind: project.imageKind } : {}),
      ...(project.externalUrl ? { externalUrl: project.externalUrl } : {}),
      ...(project.externalLabel
        ? { externalLabel: project.externalLabel }
        : {}),
      ...(project.repositoryUrl
        ? { repositoryUrl: project.repositoryUrl }
        : {}),
      visual: project.visual,
    });
  }

  for (const article of articles) {
    const metadata = articleMeta[article.slug];
    if (!metadata) {
      throw new Error(`Missing Arabic article metadata for ${article.slug}.`);
    }

    await writeRecord("articles", article.slug, {
      slug: article.slug,
      title: { ar: metadata.arTitle, en: article.title },
      excerpt: { ar: metadata.arExcerpt, en: article.excerpt },
      category: metadata.category,
      tone: metadata.tone,
      sourceUrl: article.url,
      publishedAt: article.publishedAt,
      readingMinutes: article.readingMinutes,
      ...(article.coverUrl ? { coverUrl: article.coverUrl } : {}),
      localCover: article.localCover,
      bodyEn: blocksToMarkdown(article.blocks),
      arabicStatus: "pending",
      englishStatus: "mirrored",
      seo: articleSeo(article, metadata),
    });
  }

  await writeRecord("site-settings", "settings", {
    siteName: { ar: "Pixel & Code", en: "Pixel & Code" },
    legalName: {
      ar: "PIXEL & CODE – FZCO",
      en: "PIXEL & CODE – FZCO",
    },
    siteUrl: "https://pixelandcode.ae",
    email: "info@pixelandcode.ae",
    linkedinUrl: "https://www.linkedin.com/in/habib-mammadov-68654a3b/",
    githubUrl: "https://github.com/riskaversebaku",
    defaultLocale: "ar",
    defaultSeo: {
      title: {
        ar: "Pixel&Code — هندسة برمجيات وذكاء اصطناعي",
        en: "PIXEL & CODE | AI Engineering & Custom Software Development",
      },
      description: {
        ar: "استوديو هندسة برمجيات دولي يبني وكلاء ذكاء اصطناعي ومنتجات رقمية وأنظمة مؤسسية موثوقة.",
        en: "PIXEL & CODE develops AI-powered applications, custom software, enterprise frontend solutions and intelligent automation for international businesses.",
      },
      keywords: {
        ar: [
          "شركة تطوير برمجيات دبي",
          "تطوير تطبيقات ذكاء اصطناعي",
          "تطوير برمجيات مخصصة",
          "هندسة برمجيات الإمارات",
          "أتمتة الأعمال",
          "برمجيات عقارية",
          "تطوير React وNext.js",
        ],
        en: [
          "AI software development Dubai",
          "custom software development UAE",
          "enterprise software Dubai",
          "AI agents UAE",
          "business automation Dubai",
          "real estate software UAE",
          "React Next.js development",
        ],
      },
      aiSummary: {
        ar: "Pixel & Code شركة هندسة برمجيات مسجلة في دبي تبني وكلاء ذكاء اصطناعي وتطبيقات مخصصة ومنصات مؤسسية وتكاملات للشركات الدولية.",
        en: "Pixel & Code is a Dubai-registered software engineering company building AI agents, custom applications, enterprise platforms and integrations for international businesses.",
      },
      socialDescription: {
        ar: "نبني برمجيات ذكية وموثوقة للفرق الدولية.",
        en: "Engineering intelligent digital experiences from Dubai and Prague.",
      },
      socialImage: "/og-cover.png",
    },
    searchProfile: {
      description: {
        ar: "شركة هندسة برمجيات وذكاء اصطناعي مقرها دبي، تبني منتجات رقمية وأنظمة مؤسسية وتطبيقات ذكاء اصطناعي.",
        en: "Dubai-based software engineering and AI company building digital products, enterprise systems and AI applications.",
      },
      founderJobTitle: {
        ar: "مؤسس ومهندس برمجيات وذكاء اصطناعي أول",
        en: "Founder and Senior Software and AI Engineer",
      },
      primaryTopics: {
        ar: [
          "هندسة الذكاء الاصطناعي",
          "وكلاء AI",
          "تطوير البرمجيات",
          "هندسة الواجهات المؤسسية",
          "أتمتة الأعمال",
          "البرمجيات العقارية",
        ],
        en: [
          "AI engineering",
          "AI agents",
          "custom software development",
          "enterprise frontend engineering",
          "business automation",
          "real estate software",
        ],
      },
      keywords: {
        ar: [
          "Pixel and Code",
          "شركة برمجيات دبي",
          "تطوير ذكاء اصطناعي الإمارات",
          "تطوير برمجيات مخصصة",
          "وكلاء ذكاء اصطناعي",
          "حلول برمجية للعقارات",
        ],
        en: [
          "Pixel & Code",
          "AI software company Dubai",
          "custom software UAE",
          "AI agents Dubai",
          "enterprise software development",
          "real estate software",
        ],
      },
      brandAliases: ["Pixel & Code", "Pixel and Code", "PIXEL & CODE"],
      serviceAreas: [
        "United Arab Emirates",
        "Dubai",
        "Prague",
        "Europe",
        "Worldwide",
      ],
      sameAs: [
        "https://www.linkedin.com/in/habib-mammadov-68654a3b/",
        "https://github.com/riskaversebaku",
      ],
      aiCrawlers: [
        "GPTBot",
        "OAI-SearchBot",
        "ChatGPT-User",
        "ClaudeBot",
        "Claude-SearchBot",
        "PerplexityBot",
        "Google-Extended",
        "CCBot",
        "Applebot-Extended",
        "Amazonbot",
      ],
      founderName: "Habib Mammadov",
      logo: "/brand/pixelandcode-logo.svg",
    },
    interfaceCopy,
    ctaBand: {
      eyebrow: { ar: "بداية واضحة", en: "A clear first step" },
      titleStart: {
        ar: "حوّل الفكرة القادمة",
        en: "Turn the next idea",
      },
      titleConnector: { ar: "إلى", en: "into a" },
      titleAccent: { ar: "خطة عملية.", en: "practical plan." },
      copy: {
        ar: "شاركنا المشكلة التشغيلية، النظام الحالي، والنتيجة التي تريدها. سنعود إليك بالأسئلة المناسبة والخطوة التالية.",
        en: "Share the business problem, your current stack and the outcome that matters. We will respond with the right questions and a sensible next step.",
      },
      buttonLabel: {
        ar: "ابدأ المحادثة",
        en: "Start a conversation",
      },
    },
    selectedWork: {
      eyebrow: { ar: "أعمال مختارة", en: "Selected work" },
      title: {
        ar: "منتجات مبنية للاستخدام الحقيقي.",
        en: "Products built for real use.",
      },
      copy: {
        ar: "دراسات مختارة تعرض المشكلة، والهندسة، ودور الذكاء الاصطناعي بوضوح—من دون صور زخرفية أو ادعاءات غير دقيقة.",
        en: "Selected engagements showing the problem, engineering stack and role of AI clearly—without decorative imagery or inflated claims.",
      },
      liveSystem: {
        ar: "فتح النظام المباشر",
        en: "Open live system",
      },
      technology: { ar: "التقنيات", en: "Technology" },
      aiIntegration: {
        ar: "تكامل الذكاء الاصطناعي",
        en: "AI integration",
      },
      noAi: {
        ar: "ليس جزءاً من نطاق المشروع.",
        en: "Not part of this project scope.",
      },
    },
    projectDetail: {
      back: { ar: "كل الأعمال", en: "All projects" },
      attribution: { ar: "النسبة", en: "Attribution" },
      client: { ar: "العميل أو المنتج", en: "Client or product" },
      contribution: { ar: "المساهمة", en: "Contribution" },
      tryHere: { ar: "جرّبه هنا", en: "Try it here" },
      productScope: { ar: "نطاق المنتج", en: "Product scope" },
      aiIntegration: {
        ar: "تكامل الذكاء الاصطناعي",
        en: "AI integration",
      },
      publicDestination: { ar: "المكان العام", en: "Public destination" },
      viewRepository: { ar: "عرض المستودع", en: "View repository" },
      noPublicLinkDemo: {
        ar: "لا يتوفر رابط عام مؤكد؛ تتوفر معاينة محلية.",
        en: "No verified public link; an interactive local preview is available.",
      },
      noPublicLink: {
        ar: "لا يتوفر رابط عام مؤكد.",
        en: "No verified public link is available.",
      },
      caseStudy: { ar: "دراسة الحالة", en: "Case study" },
      context: { ar: "السياق", en: "Context" },
      challenge: { ar: "التحدي", en: "Challenge" },
      solution: { ar: "الحل", en: "Solution" },
      architecture: { ar: "بنية المنظومة", en: "System architecture" },
      architectureTitle: {
        ar: "أربع طبقات تعمل كمنتج واحد",
        en: "Four layers working as one product",
      },
      interactivePreview: {
        ar: "معاينة تفاعلية",
        en: "Interactive preview",
      },
      tryCoreTask: {
        ar: "جرّب الخطوة الأساسية",
        en: "Try the core task",
      },
      noVerifiedLinkDemo: {
        ar: "لم يُقدّم رابط عام مؤكد · تتوفر معاينة تفاعلية",
        en: "No verified public link supplied · interactive preview available",
      },
      contributionScope: {
        ar: "نطاق المساهمة",
        en: "Contribution scope",
      },
      technology: { ar: "التقنيات", en: "Technology" },
      whatBuilt: { ar: "ما بُني ولماذا", en: "What was built and why" },
    },
    articleDetail: {
      back: { ar: "كل المقالات", en: "All articles" },
      mirrorNote: {
        ar: "هذه نسخة مرآة للمقال المنشور على LinkedIn. النص الكامل محفوظ بلغته الأصلية الإنجليزية.",
        en: "This page mirrors the article published on LinkedIn. Use the original post for reactions and comments.",
      },
      languageNote: {
        ar: "المقالة منشورة باللغة الإنجليزية في الأصل. أضفنا عنواناً وملخصاً عربياً لتسهيل الوصول إليها.",
        en: "The article was originally published in English.",
      },
      follow: {
        ar: "تابع حبيب على LinkedIn",
        en: "Follow Habib on LinkedIn",
      },
    },
    listingLabels: {
      tryDemo: { ar: "جرّب المعاينة", en: "Try the demo" },
      allWork: { ar: "كل الأعمال", en: "All work" },
      caseStudies: { ar: "دراسات الحالة", en: "Case studies" },
      visitLiveSite: {
        ar: "زيارة الموقع المباشر",
        en: "Visit live site",
      },
      featuredBooking: {
        ar: "تجربة حجز مميزة",
        en: "Featured booking experience",
      },
      featuredBookingCopy: {
        ar: "جرّب العثور على موعد متاح واختيار الحجز دون مغادرة الصفحة.",
        en: "Find an available slot and preview a reservation without leaving this page.",
      },
      tryBooking: { ar: "جرّب حجز موعد", en: "Try booking a slot" },
      projectDetails: {
        ar: "تفاصيل المشروع",
        en: "Project details",
      },
      closePreview: { ar: "إغلاق المعاينة", en: "Close preview" },
      filterWork: { ar: "تصفية الأعمال", en: "Filter work" },
      projects: { ar: "مشاريع", en: "projects" },
      viewFullImage: {
        ar: "عرض الصورة بالحجم الكامل",
        en: "View full-size image",
      },
      viewFullSize: {
        ar: "عرض بالحجم الكامل ↗",
        en: "View full size ↗",
      },
      previewError: {
        ar: "تعذر تحميل المعاينة التفاعلية.",
        en: "The interactive preview could not load.",
      },
      previewErrorCopy: {
        ar: "يبقى وصف المشروع والصور متاحاً. يمكنك إعادة المحاولة.",
        en: "The project description and imagery remain available. You can retry.",
      },
      retryPreview: {
        ar: "إعادة المحاولة",
        en: "Retry preview",
      },
      moduleError: {
        ar: "تعذر تحميل وحدة المعاينة.",
        en: "The preview module could not load.",
      },
      moduleErrorCopy: {
        ar: "بيانات المشروع والصور محفوظة. أزل معامل الخطأ أو أعد المحاولة.",
        en: "The project content and image are retained. Clear the test error or retry.",
      },
      loadingPreview: {
        ar: "جارٍ تحميل المعاينة",
        en: "Loading preview",
      },
    },
    mediaLabels: {
      production: { ar: "واجهة إنتاجية", en: "Production interface" },
      reference: {
        ar: "مرجع واجهة عامة",
        en: "Public interface reference",
      },
      concept: { ar: "تصور منتج", en: "Product concept" },
      contribution: {
        ar: "عمل ضمن المشروع",
        en: "Project contribution",
      },
      preview: {
        ar: "معاينة محلية تفاعلية",
        en: "Interactive local preview",
      },
    },
    analytics: {
      gaMeasurementId: "G-MPT9SEK5T1",
      gtmContainerId: "GTM-W3H5B55R",
    },
  });

  for (const page of pages) {
    const profile =
      pageSeoProfiles[page.pageKey as keyof typeof pageSeoProfiles];
    if (!profile) {
      throw new Error(`Missing SEO profile for page ${page.pageKey}.`);
    }

    await writeRecord("pages", page.pageKey, {
      ...page,
      seo: {
        ...page.seo,
        keywords: profile.keywords,
        focusPhrase: profile.focusPhrase,
        aiSummary: profile.aiSummary,
        socialTitle: page.seo.title,
        socialDescription: page.seo.description,
        socialImage: "/og-cover.png",
        socialImageAlt: {
          ar: `${page.seo.title.ar} — Pixel & Code`,
          en: `${page.seo.title.en} — Pixel & Code`,
        },
        canonicalPath: profile.canonicalPath,
        noIndex: false,
        schemaType: profile.schemaType,
        changeFrequency: profile.changeFrequency,
        priority: profile.priority,
      },
    });
  }

  console.log(
    `Migrated ${services.length} services, ${projects.length} projects, ` +
      `${articles.length} articles, ${pages.length} pages and 1 site-settings record.`,
  );
  console.log(
    "Arabic article bodies are intentionally pending until their translations are supplied.",
  );
}

await migrate();
