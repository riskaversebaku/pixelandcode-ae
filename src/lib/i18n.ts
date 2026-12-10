export type Locale = "ar" | "en";

export const localeConfig = {
  ar: {
    dir: "rtl" as const,
    htmlLang: "ar",
    home: "/",
    name: "العربية",
    alternate: "English",
  },
  en: {
    dir: "ltr" as const,
    htmlLang: "en",
    home: "/en",
    name: "English",
    alternate: "العربية",
  },
};

export function localizedPath(locale: Locale, path = "") {
  const normalized = path === "/" ? "" : path;
  return locale === "ar" ? normalized || "/" : `/en${normalized}`;
}

export function switchLocalePath(locale: Locale, pathname: string) {
  if (locale === "ar") return pathname === "/" ? "/en" : `/en${pathname}`;
  const stripped = pathname.replace(/^\/en/, "");
  return stripped || "/";
}

export const ui = {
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
    },
    footer: {
      line: "هندسة برمجيات دولية من دبي إلى العالم.",
      company: "الشركة",
      social: "تابعنا",
      rights: "جميع الحقوق محفوظة.",
      built: "هندسة وإطلاق بواسطة Pixel&Code",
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
    },
    footer: {
      line: "International software engineering, designed in the UAE and delivered globally.",
      company: "Company",
      social: "Connect",
      rights: "All rights reserved.",
      built: "Engineered and launched by Pixel&Code",
    },
  },
} as const;

export function formatDate(locale: Locale, isoDate: string) {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}
