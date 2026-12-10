import type { Locale } from "@/lib/i18n";

export type Service = {
  id: string;
  number: string;
  icon: "ai" | "product" | "automation" | "platform" | "quality" | "cloud";
  accent: string;
  eyebrow: { ar: string; en: string };
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  deliverables: { ar: string[]; en: string[] };
};

export type DemoKey =
  | "booking"
  | "bracelet"
  | "vehicle-compare"
  | "finance-period"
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
  title: { ar: string; en: string };
  summary: { ar: string; en: string };
  description: { ar: string; en: string };
  highlights: { ar: string[]; en: string[] };
  stack: string[];
  image?: string;
  imageAlt: { ar: string; en: string };
  imageKind?: "production" | "reference" | "concept" | "contribution";
  imageFit?: "contain" | "cover";
  imageBackground?: "light" | "graphite";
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
  },
  {
    id: "saas",
    number: "04",
    icon: "platform",
    accent: "violet",
    eyebrow: { ar: "منصات SaaS", en: "SaaS platforms" },
    title: {
      ar: "من أول إصدار إلى منصة قابلة للتوسع",
      en: "From first release to a platform that scales",
    },
    description: {
      ar: "نبني منتجات اشتراك وبيانات متعددة المستأجرين وأدوار وصلاحيات وتحليلات، بأساس تقني لا يحتاج إلى إعادة كتابته لاحقاً.",
      en: "We build subscription products with multi-tenant data, roles, permissions and analytics on a technical foundation that can evolve.",
    },
    deliverables: {
      ar: ["بنية متعددة المستأجرين", "اشتراكات وفوترة", "صلاحيات وأدوار", "تحليلات تشغيلية"],
      en: ["Multi-tenant architecture", "Subscriptions and billing", "Roles and permissions", "Operational analytics"],
    },
  },
  {
    id: "experience",
    number: "05",
    icon: "cloud",
    accent: "pink",
    eyebrow: { ar: "تجربة وواجهات", en: "Experience engineering" },
    title: {
      ar: "تصميم يوضح القيمة ويجعل الاستخدام أسهل",
      en: "Interfaces that make complex products feel clear",
    },
    description: {
      ar: "نصمم أنظمة تصميم وواجهات سريعة ومتاحة، ونربط الجمال بالوضوح والوصول وSEO دون التضحية بالأداء.",
      en: "We create accessible, fast interfaces and design systems where visual craft supports clarity, performance and SEO.",
    },
    deliverables: {
      ar: ["أنظمة تصميم", "تجربة استخدام", "أداء وCore Web Vitals", "وصول وSEO تقني"],
      en: ["Design systems", "UX and prototyping", "Core Web Vitals", "Accessibility and technical SEO"],
    },
  },
  {
    id: "quality",
    number: "06",
    icon: "quality",
    accent: "green",
    eyebrow: { ar: "جودة وإطلاق", en: "Quality and launch" },
    title: {
      ar: "ثقة عند الإطلاق، لا بعده",
      en: "Confidence at release time, not after",
    },
    description: {
      ar: "نغطي المسارات الحرجة باختبارات عملية ونراقب الإصدار بعد النشر، حتى تصل الميزات الجديدة دون مفاجآت في الإنتاج.",
      en: "We cover critical journeys with practical tests, release checks and production monitoring so new features ship without surprises.",
    },
    deliverables: {
      ar: ["اختبارات Playwright", "اختبارات API", "خطط إطلاق", "مراقبة الإنتاج"],
      en: ["Playwright test suites", "API checks", "Release plans", "Production monitoring"],
    },
  },
];

const projectSeed: Omit<Project, "demoKey" | "demoTask">[] = [
  {
    slug: "pandora-styling-studio",
    kind: "case-study",
    featured: true,
    year: "2024",
    category: { ar: "تجارة إلكترونية", en: "E-commerce" },
    client: "Pandora",
    title: { ar: "Pandora Styling Studio", en: "Pandora Styling Studio" },
    summary: {
      ar: "تجربة تفاعلية لبناء الأساور تتيح للعملاء اكتشاف التصاميم وتخصيصها بصرياً.",
      en: "An interactive bracelet builder that lets customers explore and personalise their own combinations.",
    },
    description: {
      ar: "ساهمت في تطوير واجهات React وTypeScript وبنية microfrontend قابلة لإعادة الاستخدام، مع ربط بيانات المنتجات وتجربة متجاوبة داخل منظومة Pandora للتجارة الإلكترونية.",
      en: "Contributed React and TypeScript interfaces, reusable microfrontend architecture, product-data integration and responsive experiences within Pandora's e-commerce ecosystem.",
    },
    highlights: {
      ar: ["تكوين المنتج بصرياً", "مكونات واجهة قابلة لإعادة الاستخدام", "تكامل microfrontend", "تجربة متجاوبة"],
      en: ["Visual product configuration", "Reusable UI components", "Microfrontend integration", "Responsive product experience"],
    },
    stack: ["React", "TypeScript", "Microfrontends", "E-commerce"],
    image: "/projects/pandora-live.jpg",
    imageAlt: { ar: "منشئ أساور Pandora مع كتالوج التعليقات وتكوين السوار المحدد", en: "Pandora bracelet builder showing the charm catalogue and selected bracelet" },
    imageKind: "production",
    imageFit: "contain",
    imageBackground: "light",
    visual: "pandora",
  },
  {
    slug: "questerland-reservation-platform",
    kind: "case-study",
    featured: true,
    year: "2024",
    category: { ar: "منتجات رقمية", en: "Digital products" },
    client: "Questerland",
    title: { ar: "نظام حجوزات Questerland", en: "Questerland Reservation System" },
    summary: {
      ar: "منصة حجز لصالة ألعاب واقع افتراضي في براغ، تغطي التوفر واختيار الوقت وإدارة الحجوزات.",
      en: "An online booking platform for a Prague escape-room venue, covering availability, time slots and reservations.",
    },
    description: {
      ar: "صممت وطورت تجربة حجز واضحة لربط العملاء بالمواعيد المتاحة، مع إدارة الحجوزات وتدفق تشغيلي يناسب فريق الصالة.",
      en: "Designed and developed a focused booking journey connecting customers to available sessions, alongside reservation management and an operational flow built for the venue team.",
    },
    highlights: {
      ar: ["جدول توفر علني", "تدفق حجز مبسط", "إدارة الحجوزات", "واجهة متجاوبة"],
      en: ["Public availability schedule", "Frictionless booking flow", "Reservation management", "Responsive interface"],
    },
    stack: ["Laravel", "PHP", "JavaScript", "MySQL"],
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
    title: { ar: "تطبيق مالي داخلي", en: "Internal Financial Application" },
    summary: {
      ar: "مساهمة في تطبيق مالي داخلي ضمن فريق مشروع مؤسسي كبير.",
      en: "Contributed to an internal financial application within a large enterprise project team.",
    },
    description: {
      ar: "تدعم هذه الفئة من التطبيقات عملاً متكرراً يعتمد على قراءة كثيفة للبيانات ومقارنتها. ركز العمل على هيكلة المعلومات والمكونات ضمن فريق هندسي مؤسسي.",
      en: "Applications in this category support recurring, information-dense work. The contribution focused on information hierarchy and reusable engineering within an enterprise delivery team.",
    },
    highlights: {
      ar: ["واجهات مالية كثيفة", "هيكلة معلومات واضحة", "تطوير مؤسسي", "بيانات حساسة"],
      en: ["Dense financial interfaces", "Clear information hierarchy", "Enterprise delivery", "Sensitive data"],
    },
    stack: ["React", "TypeScript", "Data visualisation"],
    image: "/projects/novartis.png",
    imageAlt: { ar: "تصور بصري لواجهة تطبيق مالي", en: "Illustrative financial application interface" },
    imageKind: "concept",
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
    image: "/projects/real-estate-modern.jpg",
    imageAlt: {
      ar: "منزل حديث يمثل منتج PropertyOps لإدارة العقارات",
      en: "Modern home representing the PropertyOps property management concept",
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
    image: "/projects/real-estate-interior.jpg",
    imageAlt: {
      ar: "مساحة معيشة عصرية تمثل لوحة الاستثمار العقاري",
      en: "Contemporary living space representing the real estate investment dashboard",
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
      ar: "أضف أو أزل تعليقات نموذجية وشاهد السوار والدرج يتغيران معاً.",
      en: "Add or remove sample charms and watch both the bracelet and tray update.",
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
    demoKey: "finance-period",
    demoTask: {
      ar: "غيّر الفترة المالية لمقارنة إجمالي الميزانية والإنفاق الفعلي.",
      en: "Switch the reporting period to compare budget and actual spend.",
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
