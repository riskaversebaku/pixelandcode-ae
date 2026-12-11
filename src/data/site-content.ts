import type { Locale } from "@/lib/i18n";
import type { SeoContent } from "@/lib/seo-types";

// Legacy migration seed and shared types. Runtime pages read `content/*.json`.
export type Service = {
  id: string;
  number: string;
  icon: "ai" | "product" | "automation" | "platform" | "quality" | "cloud";
  accent: string;
  eyebrow: { ar: string; en: string };
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  deliverables: { ar: string[]; en: string[] };
  outcome: { ar: string; en: string };
  keywords?: { ar: string[]; en: string[] };
};

export type DemoKey =
  | "booking"
  | "bracelet"
  | "vehicle-compare"
  | "finance-period"
  | "enterprise-finance-dashboard"
  | "insurance-cover"
  | "component-system"
  | "agent-trace"
  | "property-approval"
  | "property-portfolio"
  | "reliability-lab"
  | "users-widget"
  | "crud"
  | "dvd-rental";

export type Project = {
  slug: string;
  demoKey: DemoKey;
  demoTask: { ar: string; en: string };
  kind: "case-study" | "open-source";
  featured: boolean;
  showDemo?: boolean;
  year: string;
  category: {
    ar:
      | "ذكاء اصطناعي"
      | "منتجات رقمية"
      | "مؤسسات"
      | "تجارة إلكترونية"
      | "عقارات"
      | "مفتوح المصدر";
    en: "AI" | "Digital products" | "Enterprise" | "E-commerce" | "Real estate" | "Open source";
  };
  client: string;
  brandMark?: string;
  brandLabel?: string;
  attribution?: { ar: string; en: string };
  title: { ar: string; en: string };
  summary: { ar: string; en: string };
  description: { ar: string; en: string };
  aiIntegration?: { ar: string; en: string };
  caseStudy?: {
    context: { ar: string; en: string };
    challenge: { ar: string; en: string };
    solution: { ar: string; en: string };
  };
  architecture?: Array<{
    name: { ar: string; en: string };
    description: { ar: string; en: string };
  }>;
  highlights: { ar: string[]; en: string[] };
  stack: string[];
  image?: string;
  imageAlt: { ar: string; en: string };
  seo?: SeoContent;
  imageKind?: "production" | "reference" | "concept" | "contribution" | "preview";
  externalUrl?: string;
  externalLabel?: { ar: string; en: string };
  repositoryUrl?: string;
  visual:
    | "pandora"
    | "questerland"
    | "automotive"
    | "finance"
    | "insurance"
    | "platform"
    | "ai"
    | "lab"
    | "widget"
    | "crud"
    | "dvd"
    | "property-ops"
    | "estate-intelligence";
};

export const services: Service[] = [
  {
    id: "ai-systems",
    number: "01",
    icon: "ai",
    accent: "lime",
    eyebrow: { ar: "ذكاء اصطناعي عملي", en: "Applied AI" },
    title: {
      ar: "وكلاء ذكاء اصطناعي مرتبطون بالعمل الحقيقي",
      en: "AI agents connected to real work",
    },
    description: {
      ar: "نبني أنظمة ذكاء اصطناعي تعمل داخل العمليات الفعلية، مع أدوات محددة، وصلاحيات واضحة، وموافقات بشرية، وقابلية كاملة للتتبع.",
      en: "We build AI systems that operate inside real workflows, with scoped tools, explicit permissions, human approvals and complete observability.",
    },
    deliverables: {
      ar: ["وكلاء متعددو الخطوات", "بحث RAG داخلي", "أتمتة المستندات", "تقييمات وحواجز أمان"],
      en: ["Multi-step agents", "Internal RAG search", "Document automation", "Evaluations and guardrails"],
    },
    outcome: {
      ar: "قلّل وقت المراجعة دون التخلي عن التحكم.",
      en: "Reduce review time without losing control.",
    },
  },
  {
    id: "digital-products",
    number: "02",
    icon: "product",
    accent: "cyan",
    eyebrow: { ar: "منتجات رقمية", en: "Digital products" },
    title: {
      ar: "تطبيقات ويب من الفكرة إلى الإطلاق",
      en: "Web applications from idea to launch",
    },
    description: {
      ar: "نصمم ونطور منصات كاملة بالواجهات وقواعد البيانات وواجهات الإدارة والمصادقة، مع تركيز على سهولة الاستخدام وقابلية التوسع.",
      en: "We design and deliver complete platforms with reliable APIs, databases, admin tools and authentication, focused on usability and scale.",
    },
    deliverables: {
      ar: ["هندسة المنتج", "واجهات React وNext.js", "واجهات API", "لوحات تحكم وإدارة"],
      en: ["Product architecture", "React and Next.js interfaces", "API development", "Admin and operations tools"],
    },
    outcome: {
      ar: "انتقل من الفكرة إلى إصدار قابل للاستخدام.",
      en: "Move from idea to a usable release.",
    },
  },
  {
    id: "automation",
    number: "03",
    icon: "automation",
    accent: "orange",
    eyebrow: { ar: "تكامل وأتمتة", en: "Integration and automation" },
    title: {
      ar: "اربط أنظمتك وأزل العمل اليدوي بينها",
      en: "Connect your stack. Remove the manual work.",
    },
    description: {
      ar: "نربط CRM وERP والمدفوعات والحجوزات والأنظمة الداخلية ضمن تدفق واضح يقلل نقل البيانات والخطوات المتكررة.",
      en: "We connect CRM, ERP, payments, bookings and internal systems into clear workflows that reduce manual handoffs and operational drag.",
    },
    deliverables: {
      ar: ["تكاملات CRM وERP", "تدفقات Webhooks", "مزامنة البيانات", "بوابات دفع وحجوزات"],
      en: ["CRM and ERP integrations", "Webhook workflows", "Data synchronisation", "Payment and booking gateways"],
    },
    outcome: {
      ar: "قلّل نقل البيانات والعمل اليدوي.",
      en: "Reduce manual handoffs between systems.",
    },
  },
  {
    id: "enterprise-frontend",
    number: "04",
    icon: "platform",
    accent: "violet",
    eyebrow: { ar: "هندسة واجهات المؤسسات", en: "Enterprise frontend engineering" },
    title: {
      ar: "واجهات مؤسسية قابلة للصيانة والتوسع",
      en: "Enterprise interfaces built to evolve",
    },
    description: {
      ar: "ندعم الفرق في هندسة وتحديث تطبيقات React وNext.js وTypeScript المعقدة، مع مكونات قابلة لإعادة الاستخدام وأداء ووصول واختبارات عملية.",
      en: "We help teams architect and modernize complex React, Next.js and TypeScript applications with reusable systems, performance, accessibility and practical testing.",
    },
    deliverables: {
      ar: ["هندسة وتحديث الواجهات", "أنظمة تصميم ومكونات", "إدارة الحالة والبيانات", "أداء ووصول واختبارات"],
      en: ["Frontend architecture and modernization", "Design systems and components", "State and server-state management", "Performance, accessibility and testing"],
    },
    outcome: {
      ar: "أطلق منتجاً يمكن أن ينمو مع العمل.",
      en: "Launch a product that can scale with the business.",
    },
  },
  {
    id: "web-platforms",
    number: "05",
    icon: "cloud",
    accent: "pink",
    eyebrow: { ar: "تطوير الويب والمنصات", en: "Web development and platforms" },
    title: {
      ar: "تجارب رقمية مصممة للأداء",
      en: "Digital experiences designed to perform",
    },
    description: {
      ar: "نطور مواقع شركات ومنصات أعمال وتجارب تجارة إلكترونية عالية الجودة، تجمع التصميم الواضح بالتكامل والأداء وSEO.",
      en: "We build premium corporate sites, business platforms and e-commerce experiences that combine design quality with integration, performance and SEO.",
    },
    deliverables: {
      ar: ["مواقع ومنصات مخصصة", "تجارة إلكترونية", "واجهات متجاوبة ومتاحة", "تكاملات وSEO تقني"],
      en: ["Custom websites and platforms", "E-commerce experiences", "Responsive accessible interfaces", "Integrations and technical SEO"],
    },
    outcome: {
      ar: "اجعل التدفقات المعقدة أوضح للفريق.",
      en: "Make complex workflows clearer for your team.",
    },
  },
  {
    id: "consulting",
    number: "06",
    icon: "quality",
    accent: "green",
    eyebrow: { ar: "هندسة مخصصة واستشارات", en: "Dedicated engineering and consulting" },
    title: {
      ar: "خبرة هندسية حين يحتاجها فريقك",
      en: "Engineering expertise when you need it",
    },
    description: {
      ar: "ندعم الفرق الحالية في الاكتشاف والتخطيط والهندسة والتجارب الأولية للذكاء الاصطناعي والتنفيذ المحدد، ضمن تعاون مرن يقوده مهندس أول.",
      en: "We support existing teams with discovery, planning, architecture, AI feasibility work and scoped delivery through flexible senior-led collaboration.",
    },
    deliverables: {
      ar: ["اكتشاف وتخطيط تقني", "دعم هندسي متخصص", "إثباتات مفهوم", "مشاريع محددة أو شراكات مستمرة"],
      en: ["Technical discovery and planning", "Specialist engineering capacity", "Proofs of concept", "Scoped projects or ongoing partnerships"],
    },
    outcome: {
      ar: "أطلق بأدلة، لا بانتظار المفاجآت.",
      en: "Ship with evidence, not surprises.",
    },
  },
];

const projectSeed: Omit<Project, "demoKey" | "demoTask">[] = [
  {
    slug: "pandora-styling-studio",
    kind: "case-study",
    featured: true,
    showDemo: false,
    year: "2024",
    category: { ar: "تجارة إلكترونية", en: "E-commerce" },
    client: "Pandora",
    attribution: {
      ar: "خبرة مهنية للمؤسس · لا تمثل عميلاً مباشراً لـ PIXEL & CODE",
      en: "Founder professional experience · not presented as a direct PIXEL & CODE client",
    },
    title: { ar: "Pandora Styling Studio", en: "Pandora Styling Studio" },
    summary: {
      ar: "تجربة تجارة إلكترونية لبناء أساور Pandora بصرياً، مع عرض ثنائي وثلاثي الأبعاد وأسعار وعروض مباشرة وإضافة التصميم كاملاً إلى السلة.",
      en: "Pandora's visual bracelet-customization experience with 2D and interactive 3D views, live pricing, promotions and whole-design add to bag.",
    },
    description: {
      ar: "ساهمت في Styling Studio كواجهة microfrontend مستقلة تُحمّل عبر Module Federation داخل متاجر Pandora. تجمع التجربة اختيار السوار والبحث عن التعليقات وترتيبها بالسحب، والتصيير ثنائي وثلاثي الأبعاد، والأسعار والعروض الخاصة بكل سوق، وإضافة التكوين كاملاً إلى السلة. يدعمها BFF عبر Modern.js يربط طبقة التجارة وبيانات المنتجات والبحث والمحتوى والأصول ثلاثية الأبعاد.",
      en: "Contributed to Styling Studio as an independently deployed microfrontend loaded through Module Federation across Pandora storefronts. The experience combines bracelet selection, charm search and drag reordering, 2D/3D visualization, market-aware pricing and promotions, and whole-design add to bag. A Modern.js BFF connects it to commerce, product, search, content and 3D-asset services.",
    },
    aiIntegration: {
      ar: "لم يكن نموذج ذكاء اصطناعي ضمن نطاق المنتج. تعتمد التجربة على بيانات الكتالوج المنظمة وقواعد التكوين والبحث والتسعير والعروض.",
      en: "No AI model was part of the product scope. The experience is driven by structured catalogue data, composition rules, search, pricing and promotion services.",
    },
    caseStudy: {
      context: {
        ar: "يتيح Styling Studio للعملاء اختيار سوار وإضافة التعليقات وترتيبها ومشاهدة التصميم ثنائي أو ثلاثي الأبعاد مع أسعار وعروض دقيقة لكل سوق، ثم إضافة التصميم كاملاً إلى السلة.",
        en: "Styling Studio lets customers choose a bracelet, add and reorder charms, inspect the design in 2D or interactive 3D with market-accurate pricing and promotions, then add the complete composition to bag.",
      },
      challenge: {
        ar: "كان المطلوب تقديم تجربة تخصيص غنية تعمل داخل عدة متاجر وواجهات مضيفة، مع الحفاظ على أداء العرض ثلاثي الأبعاد، وقواعد التجارة لكل سوق، والوصولية، والتكامل دون ربط المنتج بمضيف واحد.",
        en: "The challenge was delivering a rich configurator across multiple storefront hosts while preserving 3D performance, market-specific commerce rules, accessibility and integration without coupling the product to one host.",
      },
      solution: {
        ar: "تم فصل التجربة كواجهة Module Federation مع حالة عميل وخادم مستقلة، وتحميل كسول للعرض ثلاثي الأبعاد، وBFF موحّد للمنتجات والبحث والأسعار والعروض والسلة والترجمات والأصول.",
        en: "The solution separates the experience as a Module Federation remote with dedicated client and server state, lazy-loaded 3D rendering, and a BFF for products, search, pricing, promotions, baskets, translations and assets.",
      },
    },
    highlights: {
      ar: ["تخصيص ثنائي وثلاثي الأبعاد", "أسعار وعروض مباشرة", "بحث وترتيب التعليقات", "إضافة التصميم كاملاً إلى السلة"],
      en: ["2D and interactive 3D customization", "Live pricing and promotions", "Charm search and reordering", "Whole-design add to bag"],
    },
    stack: ["React 18", "TypeScript", "Node.js", "TanStack Query", "Three.js", "Tailwind CSS", "Framer Motion", "Docker"],
    architecture: [
      {
        name: { ar: "التكامل مع المتجر", en: "Storefront integration" },
        description: {
          ar: "واجهة مستقلة تُحمّل عبر Module Federation داخل PWA وواجهات Spark، وتتواصل مع المضيف عبر أحداث PCP وعقود واضحة.",
          en: "An independently deployed Module Federation remote loaded by PWA and Spark storefronts, communicating through PCP events and explicit host contracts.",
        },
      },
      {
        name: { ar: "تجربة Styling Studio", en: "Styling Studio experience" },
        description: {
          ar: "React 18 مع Zustand وTanStack Query والبحث الافتراضي والسحب باللمس، إضافة إلى عرض DOM ثنائي الأبعاد وThree.js ثلاثي الأبعاد.",
          en: "React 18 with Zustand, TanStack Query, virtualized discovery and touch drag-and-drop, plus DOM-based 2D and Three.js-powered 3D visualization.",
        },
      },
      {
        name: { ar: "واجهة BFF", en: "Backend for frontend" },
        description: {
          ar: "خادم Modern.js للمنتجات والبحث والتكوين والأسعار والعروض والسلال والترجمات والأصول ثلاثية الأبعاد، مع تحقق وتخزين مؤقت ومراقبة.",
          en: "A Modern.js BFF for products, search, compositions, pricing, promotions, baskets, translations and 3D assets, with validation, caching and observability.",
        },
      },
      {
        name: { ar: "منظومة التجارة", en: "Commerce ecosystem" },
        description: {
          ar: "تكامل مع DOL وSalesforce Commerce وBloomreach وAmplience وLaunchDarkly وTealium وNew Relic عبر بوابة Kong.",
          en: "Integration with DOL, Salesforce Commerce, Bloomreach, Amplience, LaunchDarkly, Tealium and New Relic through the Kong gateway.",
        },
      },
    ],
    image: "/projects/pandora-live.jpg",
    imageAlt: { ar: "منشئ أساور Pandora مع كتالوج التعليقات وتكوين السوار المحدد", en: "Pandora bracelet builder showing the charm catalogue and selected bracelet" },
    imageKind: "production",
    visual: "pandora",
  },
  {
    slug: "questerland-reservation-platform",
    kind: "case-study",
    featured: true,
    year: "2024",
    category: { ar: "منتجات رقمية", en: "Digital products" },
    client: "Questerland",
    title: { ar: "منصة حجوزات وتشغيل Questerland", en: "Questerland Reservation & Operations Platform" },
    summary: {
      ar: "منظومة متكاملة للحجز وتشغيل صالة ألعاب الهروب، تربط تجربة العميل بالجدولة والطلبات والصور وأدوات الفريق الداخلية.",
      en: "An integrated booking and venue-operations platform connecting the customer journey with schedules, orders, photos and internal team tools.",
    },
    description: {
      ar: "طورت منظومة متعددة التطبيقات تضم واجهات React مدمجة داخل WordPress، وواجهة API عبر Express، ووحدات Odoo 18 للحجوزات وأعياد الميلاد والتقارير وإدارة الموظفين، إلى جانب أدوات Laravel التشغيلية القائمة. تغطي المنظومة الحجوزات العامة والجماعية، وعروض أعياد الميلاد، والإلغاء، ومشاركة الطلب، وصور العملاء، والجداول والحجوزات المحجوبة.",
      en: "Built a multi-application platform spanning React microfrontends embedded in WordPress, an Express API, Odoo 18 modules for reservations, birthdays, reporting and staff management, plus the established Laravel operations tools. The system covers public and group bookings, birthday quotes and orders, cancellation, share links, customer photos, schedules and operational blockings.",
    },
    aiIntegration: {
      ar: "لا يستخدم تدفق الإنتاج الحالي نموذج ذكاء اصطناعي. توفر بيانات الحجز أساساً نظيفاً للتنبؤ بالطلب ودعم الحجز المساعد مستقبلاً.",
      en: "The current production flow does not use an AI model. Its reservation data provides a clean foundation for future demand forecasting and assisted booking support.",
    },
    caseStudy: {
      context: {
        ar: "تخدم المنظومة جلسات مدتها 60 دقيقة لفرق من 2 إلى 5 لاعبين، مع توفر التجربة باللغتين التشيكية والإنجليزية وتسعير على مستوى الفريق، إضافة إلى حجوزات المجموعات وأعياد الميلاد.",
        en: "The platform supports 60-minute sessions for teams of 2–5 players, CZ/EN availability and team-level pricing, alongside group reservations and birthday experiences.",
      },
      challenge: {
        ar: "كان التحدي هو توحيد تجربة عميل مستضافة داخل WordPress مع قواعد توفر وتسعير وإلغاء معقدة، وفي الوقت نفسه تزويد فريق الصالة بأدوات تشغيل وتقارير وصلاحيات دون ربط الواجهة العامة مباشرة بالنظام الداخلي.",
        en: "The challenge was unifying a WordPress-hosted customer experience with complex availability, pricing and cancellation rules while giving venue staff operational, reporting and permission tools without coupling the public UI directly to the back office.",
      },
      solution: {
        ar: "تفصل البنية واجهات React المصغرة عن طبقة API وعن Odoo، مع مكوّن WordPress مخصص للعزل والتحميل، وعقود API للتحقق والتوفر والعروض والطلبات، ووحدات Odoo أصلية للتشغيل اليومي.",
        en: "The architecture separates React microfrontends, the API layer and Odoo, using a dedicated WordPress integration plugin, validated contracts for availability, quotes and orders, and native Odoo modules for daily operations.",
      },
    },
    architecture: [
      {
        name: { ar: "تجربة العميل", en: "Customer experience" },
        description: {
          ar: "واجهات React وTypeScript للحجز وأعياد الميلاد وصور العملاء، تُحمّل كواجهات مصغرة داخل WordPress مع عزل Shadow DOM.",
          en: "React and TypeScript reservation, birthday and customer-photo microfrontends embedded in WordPress with Shadow DOM isolation.",
        },
      },
      {
        name: { ar: "واجهة API", en: "API layer" },
        description: {
          ar: "خدمة Express للتحقق من الطلبات والتوفر والأسعار والطلبات والإلغاء وروابط المشاركة وتنزيل الصور.",
          en: "An Express service handling validation, availability, quotes, orders, cancellation, share links and photo delivery.",
        },
      },
      {
        name: { ar: "العمليات", en: "Operations" },
        description: {
          ar: "وحدات Odoo 18 للحجوزات وطلبات أعياد الميلاد والكتالوج والتقارير والفوترة وصلاحيات الموظفين وإدارة إصدارات الواجهات.",
          en: "Odoo 18 modules for reservations, birthday orders, catalogue, reports, invoicing, staff permissions and microfrontend release management.",
        },
      },
      {
        name: { ar: "الأدوات القائمة", en: "Established tooling" },
        description: {
          ar: "لوحة Laravel لإدارة الجداول والحجوزات المحجوبة والمخزون والشهادات والتقارير والصور وتكامل Telegram.",
          en: "A Laravel operations console for schedules, blockings, inventory, certificates, reports, photos and Telegram integration.",
        },
      },
    ],
    highlights: {
      ar: ["حجوزات عامة وجماعية", "عروض وطلبات أعياد الميلاد", "العمليات والتقارير", "واجهات مصغرة داخل WordPress"],
      en: ["Public and group reservations", "Birthday quotes and orders", "Operations and reporting", "WordPress microfrontend delivery"],
    },
    stack: ["React 18", "TypeScript", "Express", "Node.js", "Odoo 18", "PostgreSQL", "WordPress", "Laravel"],
    image: "/projects/questerland-schedule.jpg",
    imageAlt: { ar: "جدول الحجز العلني في Questerland مع اختيار عدد اللاعبين والأيام والمدة والأسعار", en: "Questerland public booking schedule with player count, dates, times and team prices" },
    imageKind: "production",
    externalUrl: "https://questerland.cz/unikovy-pokoj-carodejnicka-skola/#rozvrh",
    externalLabel: { ar: "عرض نظام الحجز المباشر", en: "View live reservation system" },
    visual: "questerland",
  },
  {
    slug: "drivvn-stellantis",
    kind: "case-study",
    featured: true,
    year: "2025",
    category: { ar: "تجارة إلكترونية", en: "E-commerce" },
    client: "Drivvn / Stellantis",
    title: { ar: "منصة البيع الرقمي للسيارات", en: "Automotive Digital Retail" },
    summary: {
      ar: "مساهمة في منصة تجزئة رقمية للسيارات ضمن منظومة Stellantis بالتعاون مع Drivvn.",
      en: "Contributed to an automotive retail platform in the Stellantis ecosystem while working with Drivvn.",
    },
    description: {
      ar: "مشروع يجمع اكتشاف السيارة والمقارنة بين الطرازات وعرض معلومات التمويل ضمن رحلة شراء رقمية واضحة. جاءت المساهمة من خلال فريق Drivvn.",
      en: "A commerce experience spanning vehicle discovery, model comparison and finance information. My contribution was delivered through the Drivvn team.",
    },
    highlights: {
      ar: ["اكتشاف الطرازات", "معلومات التمويل", "رحلة شراء رقمية", "منصة مؤسسية"],
      en: ["Vehicle discovery", "Finance information", "Digital buying journey", "Enterprise platform"],
    },
    stack: ["React", "TypeScript", "Digital retail", "Enterprise UI"],
    image: "/projects/drivvn.jpg",
    imageAlt: { ar: "واجهة متجر Peugeot الرقمي", en: "Peugeot digital store interface" },
    imageKind: "contribution",
    visual: "automotive",
  },
  {
    slug: "novartis-financial-platform",
    kind: "case-study",
    featured: false,
    year: "2023",
    category: { ar: "مؤسسات", en: "Enterprise" },
    client: "Novartis",
    attribution: {
      ar: "خبرة مهنية للمؤسس · لا تمثل عميلاً مباشراً لـ PIXEL & CODE",
      en: "Founder professional experience · not presented as a direct PIXEL & CODE client",
    },
    title: { ar: "تحليلات مالية مؤسسية", en: "Enterprise Finance Analytics" },
    summary: {
      ar: "مساهمة في لوحات تحكم وجداول بيانات مالية عالية الكثافة ضمن فريق تطبيق مؤسسي كبير.",
      en: "Contributed dashboard and dense-table interfaces within a large enterprise financial application team.",
    },
    description: {
      ar: "مساهمة في واجهات React وTypeScript لتحليل الميزانيات والإنفاق والتوقعات ومراكز التكلفة داخل تطبيق مالي مؤسسي. ركز العمل على تنظيم بيانات كثيفة في لوحات قابلة للقراءة وجداول قابلة للفرز والتصفية، مع الحفاظ على وضوح الحالات والتفاصيل ضمن فريق تسليم كبير.",
      en: "Contributed React and TypeScript interfaces for budgets, spend, forecasts and cost centres within an enterprise financial application. The work focused on turning information-dense data into readable dashboards and sortable, filterable tables while retaining clear status and record-level detail inside a larger delivery team.",
    },
    highlights: {
      ar: ["مراقبة الميزانية والإنفاق", "تحليل مراكز التكلفة", "جداول قابلة للفرز والتصفية", "واجهات React مؤسسية"],
      en: ["Budget and spend monitoring", "Cost-centre analysis", "Sortable and filterable ledgers", "Enterprise React interfaces"],
    },
    stack: ["React 19", "Next.js 15", "TypeScript", "D3.js", "TanStack Table", "Tailwind CSS", "Responsive SVG", "Intl", "Accessibility"],
    image: "/projects/novartis-dashboard.jpg",
    imageAlt: {
      ar: "لوحة مالية تفاعلية ببيانات خيالية تعرض مخطط D3 للتوزيع الإقليمي",
      en: "Interactive fictional finance dashboard showing a D3 spend chart and regional allocation",
    },
    imageKind: "preview",
    visual: "finance",
  },
  {
    slug: "colonnade-insurance",
    kind: "case-study",
    featured: false,
    year: "2023",
    category: { ar: "منتجات رقمية", en: "Digital products" },
    client: "Colonnade",
    title: { ar: "رحلة شراء التأمين", en: "Insurance Purchasing Journey" },
    summary: {
      ar: "مساهمة في رحلة رقمية لشراء التأمين، تركز على خطوات مفهومة ومعلومات واضحة.",
      en: "Contributed to a digital customer journey for purchasing insurance with clear steps and careful information design.",
    },
    description: {
      ar: "التأمين قرار مدروس؛ يحتاج العميل إلى فهم المعلومات المطلوبة وموقعه في الرحلة وما سيحدث بعدها. ساهمت ضمن فريق التسليم في تجربة العميل الرقمية.",
      en: "Insurance is a considered purchase. Customers need to understand what is requested, where they are in the process and what happens next. I contributed within the customer-facing delivery team.",
    },
    highlights: {
      ar: ["رحلة شراء منظمة", "وضوح المعلومات", "خطوات قابلة للفهم", "تجربة عميل"],
      en: ["Structured purchasing flow", "Information clarity", "Understandable steps", "Customer experience"],
    },
    stack: ["React", "TypeScript", "Insurance UX"],
    image: "/projects/colonnade.png",
    imageAlt: { ar: "واجهة بدء مطالبة تأمين من Colonnade", en: "Colonnade claims registration interface" },
    imageKind: "reference",
    visual: "insurance",
  },
  {
    slug: "enterprise-react-platform",
    kind: "case-study",
    featured: false,
    year: "2022",
    category: { ar: "مؤسسات", en: "Enterprise" },
    client: "Enterprise platform",
    title: { ar: "منصة React مؤسسية", en: "Enterprise React Platform" },
    summary: {
      ar: "هندسة واجهات لمنصة React كبيرة مع نظام مكونات، أمان أنواع، وأداء محدود في CI.",
      en: "Frontend engineering for a large React platform with a shared component system, strict typing and performance budgets in CI.",
    },
    description: {
      ar: "عمل متدرج على منصة نمت عضوياً لسنوات، بهدف توحيد الأنماط وتقليل التكرار وتحسين سرعة الفرق دون إعادة كتابة كاملة.",
      en: "Incremental work on a platform that had grown organically for years, aligning patterns, reducing duplication and improving team velocity without a disruptive rewrite.",
    },
    highlights: {
      ar: ["نظام مكونات مشترك", "TypeScript صارم", "ميزانيات أداء", "اختبارات متعددة المستويات"],
      en: ["Shared component system", "Strict TypeScript", "Performance budgets", "Layered testing"],
    },
    stack: ["React", "TypeScript", "React Query", "Playwright", "CI/CD"],
    imageAlt: { ar: "تصور بصري لمنصة React مؤسسية", en: "Abstract enterprise React platform visual" },
    visual: "platform",
  },
  {
    slug: "ai-agent-automation-platform",
    kind: "case-study",
    featured: true,
    year: "2026",
    category: { ar: "ذكاء اصطناعي", en: "AI" },
    client: "Product concept",
    title: { ar: "منصة وكلاء وأتمتة", en: "AI Agent Automation Platform" },
    summary: {
      ar: "منصة وكلاء ذكاء اصطناعي تربط النماذج اللغوية بأنظمة CRM وERP والمستندات ضمن عمليات قابلة للتتبع.",
      en: "An AI agent platform connecting LLMs to CRM, ERP and document systems through observable business workflows.",
    },
    description: {
      ar: "أدوات وظيفية محددة، وصول قائم على الصلاحيات، بوابات موافقة بشرية، وسجلات كاملة لكل خطوة واستدعاء، بدلاً من روبوت محادثة معزول.",
      en: "Explicit tools, permission-aware access, human approval gates and complete logs for each reasoning step and tool call, instead of an isolated chatbot.",
    },
    aiIntegration: {
      ar: "طبقة أساسية للمنتج تشمل تنسيق النماذج اللغوية، واستدعاء الأدوات، والوصول حسب الصلاحيات، والموافقات البشرية، والتنفيذ القابل للتتبع.",
      en: "A core product layer covering LLM orchestration, tool calling, permission-aware access, human approvals and traceable execution.",
    },
    highlights: {
      ar: ["وكلاء متعددو الخطوات", "تكامل CRM وERP", "موافقات بشرية", "تحكم في الكلفة والتتبع"],
      en: ["Multi-step agents", "CRM and ERP integration", "Human approval gates", "Cost and audit controls"],
    },
    stack: ["Next.js", "TypeScript", "OpenAI", "PostgreSQL", "OpenTelemetry"],
    imageAlt: { ar: "تصور بصري لمنصة وكلاء ذكاء اصطناعي", en: "Abstract AI agent platform visual" },
    visual: "ai",
  },
  {
    slug: "propertyops",
    kind: "case-study",
    featured: true,
    year: "2026",
    category: { ar: "عقارات", en: "Real estate" },
    client: "Property operations concept",
    title: { ar: "PropertyOps", en: "PropertyOps" },
    summary: {
      ar: "منصة تشغيل ذكية تحوّل طلبات الصيانة غير المهيكلة إلى إجراءات موثقة ومحددة الصلاحيات.",
      en: "An intelligent operations platform that turns unstructured maintenance requests into validated, permission-aware workflows.",
    },
    description: {
      ar: "يتعامل PropertyOps مع طلب مستأجر بسيط كبداية لعملية كاملة: تحديد العقار، التحقق من السجل، تصنيف المشكلة، اختيار الإجراء المناسب، طلب موافقة بشرية عند الحاجة، ثم تسجيل النتيجة في سجل قابل للتدقيق. صُمم كنموذج عملي لمديري العقارات الذين يعملون حالياً بين البريد وExcel وأنظمة متعددة.",
      en: "PropertyOps treats a tenant message as the start of a complete operational workflow: identify the property, validate the record, classify the issue, select the right action, request human approval when needed, and record the outcome in an auditable trail. It is a working product concept for property teams currently moving work between email, spreadsheets and disconnected systems.",
    },
    highlights: {
      ar: ["طلبات صيانة ذكية", "سياسات وموافقات بشرية", "تتبع كامل للإجراء", "تكامل مع الأنظمة القائمة"],
      en: ["Intelligent maintenance requests", "Policies and human approvals", "Full action history", "Integration with existing systems"],
    },
    stack: ["Next.js", "TypeScript", "OpenTelemetry", "Zod", "SQLite"],
    imageAlt: {
      ar: "معاينة طلب الصيانة والموافقة عليه",
      en: "Maintenance request and approval preview",
    },
    imageKind: "concept",
    visual: "property-ops",
  },
  {
    slug: "estate-intelligence",
    kind: "case-study",
    featured: false,
    year: "2026",
    category: { ar: "عقارات", en: "Real estate" },
    client: "Investment product concept",
    title: {
      ar: "لوحة ذكاء للمحفظة العقارية",
      en: "Real Estate Portfolio Intelligence",
    },
    summary: {
      ar: "تصور منتج يجمع أداء الإيجارات والإشغال والصيانة والتدفق النقدي في مساحة قرار واحدة.",
      en: "A product concept unifying rent, occupancy, maintenance and cash-flow signals into one decision workspace.",
    },
    description: {
      ar: "صُممت هذه الفكرة لمالكي ومستثمري العقارات الذين يحتاجون إلى مقارنة الأصول وفهم المخاطر بسرعة. تجمع الواجهة مؤشرات المحفظة، تنبيهات الإشغال، تكاليف الصيانة، وحركة التدفق النقدي ضمن تجربة واضحة قابلة للتوسع إلى منصة إدارة كاملة.",
      en: "Created for property owners and investors who need to compare assets and understand risk quickly. The interface combines portfolio indicators, occupancy alerts, maintenance costs and cash-flow movement in a clear experience designed to scale into a full management platform.",
    },
    highlights: {
      ar: ["مقارنة الأصول", "إشغال وتجديدات", "تدفق نقدي", "تصميم متجاوب"],
      en: ["Asset comparison", "Occupancy and renewals", "Cash-flow visibility", "Responsive experience"],
    },
    stack: ["React", "TypeScript", "Data visualisation", "Product design"],
    imageAlt: {
      ar: "معاينة مؤشرات المحفظة العقارية",
      en: "Property portfolio metrics preview",
    },
    imageKind: "concept",
    visual: "estate-intelligence",
  },
  {
    slug: "agent-reliability-lab",
    kind: "open-source",
    featured: true,
    year: "2026",
    category: { ar: "مفتوح المصدر", en: "Open source" },
    client: "Open source",
    title: { ar: "Agent Reliability Lab", en: "Agent Reliability Lab" },
    summary: {
      ar: "مختبر قابل للتشغيل يختبر ما إذا كان وكيل الذكاء الاصطناعي يتخذ قرارات صحيحة، لا فقط يستدعي الأدوات بنجاح.",
      en: "A deterministic lab that tests whether an AI agent makes the right business decision, not only whether its tool calls succeed.",
    },
    description: {
      ar: "يربط OpenTelemetry وJaejer مع مقيّم مستقل لسيناريوهات الدعم، ويكشف الحالة التي ينجح فيها التنفيذ تقنياً بينما يفشل القرار.",
      en: "Connects OpenTelemetry and Jaeger with an independent evaluator for support scenarios, exposing cases where execution succeeds while the business decision fails.",
    },
    highlights: {
      ar: ["تتبع موزع", "تقييم مستقل للقرار", "سيناريوهات قابلة للتكرار", "بوابة نشر"],
      en: ["Distributed tracing", "Independent decision evaluation", "Reproducible scenarios", "Deployment gate"],
    },
    stack: ["TypeScript", "OpenTelemetry", "Jaeger", "Node.js"],
    imageAlt: { ar: "مشروع Agent Reliability Lab", en: "Agent Reliability Lab project" },
    externalUrl: "https://github.com/riskaversebaku/agent-reliability-lab",
    repositoryUrl: "https://github.com/riskaversebaku/agent-reliability-lab",
    visual: "lab",
  },
  {
    slug: "users-widget",
    kind: "open-source",
    featured: false,
    year: "2026",
    category: { ar: "مفتوح المصدر", en: "Open source" },
    client: "Open source",
    title: { ar: "Users Widget", en: "Users Widget" },
    summary: {
      ar: "مكوّن React قابل لإعادة الاستخدام لعرض إحصاءات المستخدمين، مع Storybook وواجهة API.",
      en: "A reusable React widget for user statistics, backed by a typed API and documented with Storybook.",
    },
    description: {
      ar: "مكوّن قابل للتوزيع مبني بـReact وTypeScript وVite، ويتضمن حالات تحميل وخطأ وحدود أمان وواجهة API صغيرة.",
      en: "A distributable component built with React, TypeScript and Vite, including loading and error states, error boundaries and a small API.",
    },
    highlights: {
      ar: ["مكوّن قابل للنشر", "React 19", "Storybook", "API بلغة Python"],
      en: ["Publishable component", "React 19", "Storybook", "Python API"],
    },
    stack: ["React", "TypeScript", "Vite", "Python"],
    imageAlt: { ar: "مشروع Users Widget", en: "Users Widget project" },
    externalUrl: "https://github.com/riskaversebaku/users-widget",
    repositoryUrl: "https://github.com/riskaversebaku/users-widget",
    visual: "widget",
  },
  {
    slug: "test-crud",
    kind: "open-source",
    featured: false,
    year: "2024",
    category: { ar: "مفتوح المصدر", en: "Open source" },
    client: "Engineering lab",
    title: { ar: "CRUD Application", en: "CRUD Application" },
    summary: {
      ar: "تطبيق عملي لعمليات الإنشاء والقراءة والتحديث والحذف باستخدام React وTypeScript.",
      en: "A focused React and TypeScript application demonstrating create, read, update and delete flows.",
    },
    description: {
      ar: "مشروع عملي يجمع واجهة مستخدم واضحة مع عمليات بيانات أساسية، واستخدام TypeScript في تنظيم الأنواع والتفاعل مع الواجهات البرمجية.",
      en: "A compact engineering project combining a clear interface with core data operations and typed interactions with an API.",
    },
    highlights: {
      ar: ["تدفقات CRUD", "React", "TypeScript", "واجهة تطبيق"],
      en: ["CRUD flows", "React", "TypeScript", "Application UI"],
    },
    stack: ["React", "TypeScript", "Create React App"],
    imageAlt: { ar: "مشروع CRUD", en: "CRUD project" },
    externalUrl: "https://github.com/riskaversebaku/test-crud",
    repositoryUrl: "https://github.com/riskaversebaku/test-crud",
    visual: "crud",
  },
  {
    slug: "dvd-rental-system",
    kind: "open-source",
    featured: false,
    year: "2024",
    category: { ar: "مفتوح المصدر", en: "Open source" },
    client: "Engineering exercise",
    title: { ar: "DVD Rental System", en: "DVD Rental System" },
    summary: {
      ar: "تطبيق React لمحاكاة متجر تأجير أقراص، يتضمن الحجوزات والإرجاع وتفاصيل العملاء.",
      en: "A React rental-store application covering reservations, returns and customer details.",
    },
    description: {
      ar: "تمرين هندسي يتضمن قواعد عمل وتجارب واجهة للبحث عن الأفلام والتأجير والإرجاع، مع تركيز على صحة التدفقات وحالات الاستخدام.",
      en: "An engineering exercise with business rules and interface flows for browsing, renting and returning films, focused on correct state transitions.",
    },
    highlights: {
      ar: ["قواعد عمل", "تدفق إرجاع", "تفاصيل العميل", "React"],
      en: ["Business rules", "Return flow", "Customer details", "React"],
    },
    stack: ["React", "TypeScript", "Business logic"],
    imageAlt: { ar: "مشروع DVD Rental System", en: "DVD Rental System project" },
    externalUrl: "https://github.com/riskaversebaku/test-dvd-rentals",
    repositoryUrl: "https://github.com/riskaversebaku/test-dvd-rentals",
    visual: "dvd",
  },
];

const demoBySlug: Record<string, { demoKey: DemoKey; demoTask: Project["demoTask"] }> = {
  "questerland-reservation-platform": {
    demoKey: "booking",
    demoTask: {
      ar: "اختر حجم الفريق ويوماً وموعداً متاحاً لعرض سعر الفريق بتوقيت براغ.",
      en: "Choose a team size, day and available time to see the per-team price in Prague-local time.",
    },
  },
  "pandora-styling-studio": {
    demoKey: "bracelet",
    demoTask: {
      ar: "ابحث عن تعليق، وغيّر العرض بين ثنائي وثلاثي الأبعاد، ورتب التكوين، ثم عاين إضافته إلى السلة.",
      en: "Find a charm, switch between 2D and 3D, reorder the composition and preview adding it to bag.",
    },
  },
  "drivvn-stellantis": {
    demoKey: "vehicle-compare",
    demoTask: {
      ar: "قارن بين سيارتين نموذجيتين واعرف الفروق الرئيسية.",
      en: "Compare two sample vehicles and inspect their key differences.",
    },
  },
  "novartis-financial-platform": {
    demoKey: "enterprise-finance-dashboard",
    demoTask: {
      ar: "استكشف الميزانية والإنفاق والتوقعات عبر مخطط D3 تفاعلي وجدول مالي كبير مبني على TanStack Table.",
      en: "Explore budget, spend and forecast through an interactive D3 chart and a large TanStack financial ledger.",
    },
  },
  "colonnade-insurance": {
    demoKey: "insurance-cover",
    demoTask: {
      ar: "اختر مستوى تغطية نموذجياً لمراجعة ملخص وثيقة المثال.",
      en: "Choose a sample coverage level to review the example policy summary.",
    },
  },
  "enterprise-react-platform": {
    demoKey: "component-system",
    demoTask: {
      ar: "غيّر كثافة أحد المكونات وحالته لفحص واجهة النتيجة.",
      en: "Change a sample component's density and state to inspect the resulting interface.",
    },
  },
  "ai-agent-automation-platform": {
    demoKey: "agent-trace",
    demoTask: {
      ar: "اختر طلباً نموذجياً ثم تابع أي نظام يتولى كل مرحلة.",
      en: "Choose a sample request and trace which system handles each stage.",
    },
  },
  propertyops: {
    demoKey: "property-approval",
    demoTask: {
      ar: "راجع طلب صيانة خيالياً ثم وافق عليه أو أجّله لمشاهدة الخطوة التالية.",
      en: "Review a fictional maintenance request, then approve or defer it to see the next step.",
    },
  },
  "estate-intelligence": {
    demoKey: "property-portfolio",
    demoTask: {
      ar: "اختر عقاراً نموذجياً لعرض الإشغال والصيانة والتدفق النقدي.",
      en: "Select a sample property to inspect occupancy, maintenance and cash flow.",
    },
  },
  "agent-reliability-lab": {
    demoKey: "reliability-lab",
    demoTask: {
      ar: "شغّل سيناريو ثابتاً وقارن القرار المتوقع بقرار الوكيل وتفسيره.",
      en: "Run a fixed scenario and compare the expected decision with the simulated agent decision.",
    },
  },
  "users-widget": {
    demoKey: "users-widget",
    demoTask: {
      ar: "غيّر فترة التقرير لمشاهدة الإحصاءات والملخص المحدث.",
      en: "Switch the reporting range to see updated statistics and summary text.",
    },
  },
  "test-crud": {
    demoKey: "crud",
    demoTask: {
      ar: "أضف سجلاً خيالياً أو عدّله أو احذفه، ثم أعد ضبط القائمة.",
      en: "Add, edit or delete a fictional record, then reset the fixture.",
    },
  },
  "dvd-rental-system": {
    demoKey: "dvd-rental",
    demoTask: {
      ar: "احجز عنواناً نموذجياً ثم أعده وشاهد التوفر يتغير.",
      en: "Reserve a sample title, then return it and watch availability update.",
    },
  },
};

export const projects: Project[] = projectSeed.map((project) => ({
  ...project,
  ...demoBySlug[project.slug],
}));

export function getLocalized<T>(locale: Locale, value: { ar: T; en: T }): T {
  return value[locale];
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
