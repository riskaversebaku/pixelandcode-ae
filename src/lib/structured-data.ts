import type { Article, ArticleBlock } from "@/data/article-meta";
import { cmsServices } from "@/data/cms-services";
import type { Project } from "@/data/site-content";
import { cmsSettings } from "@/lib/cms-settings";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { SeoContent } from "@/lib/seo-types";
import { SITE_URL } from "@/lib/site";

function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

function canonicalLocalizedPath(locale: Locale, path: string) {
  const localized = localizedPath(locale, path);
  return localized === "/" ? "/" : `${localized.replace(/\/$/, "")}/`;
}

function organizationId() {
  return `${SITE_URL}/#organization`;
}

function websiteId() {
  return `${SITE_URL}/#website`;
}

function breadcrumbSchema(
  canonicalPath: string,
  locale: Locale,
  name: string,
) {
  if (canonicalPath === "/") return null;
  const labels =
    locale === "ar"
      ? ["الرئيسية", name]
      : ["Home", name];
  const paths =
    canonicalPath === "/"
      ? [localizedPath(locale)]
      : [
          canonicalLocalizedPath(locale, "/"),
          canonicalLocalizedPath(locale, canonicalPath),
        ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: paths.map((path, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: labels[index],
      item: absoluteUrl(path),
    })),
  };
}

export function getOrganizationSchema(locale: Locale) {
  const profile = cmsSettings.searchProfile;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": organizationId(),
    name: cmsSettings.siteName[locale],
    legalName: cmsSettings.legalName[locale],
    alternateName: profile.brandAliases,
    url: SITE_URL,
    logo: absoluteUrl(profile.logo),
    image: absoluteUrl(cmsSettings.defaultSeo.socialImage),
    email: cmsSettings.email,
    description: profile.description[locale],
    founder: {
      "@type": "Person",
      name: profile.founderName,
      jobTitle: profile.founderJobTitle[locale],
      url: cmsSettings.linkedinUrl,
    },
    sameAs: profile.sameAs,
    areaServed: profile.serviceAreas,
    knowsAbout: profile.primaryTopics[locale],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: cmsSettings.email,
      availableLanguage: ["Arabic", "English"],
    },
  };
}

export function getWebsiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(),
    url: absoluteUrl(canonicalLocalizedPath(locale, "/")),
    name: cmsSettings.siteName[locale],
    description: cmsSettings.searchProfile.description[locale],
    inLanguage: locale,
    publisher: { "@id": organizationId() },
  };
}

export function getPageSchema(
  seo: SeoContent,
  locale: Locale,
  fallbackPath = "/",
) {
  const canonicalPath = seo.canonicalPath ?? fallbackPath;
  const url = absoluteUrl(canonicalLocalizedPath(locale, canonicalPath));
  const name = seo.title[locale];
  return {
    "@context": "https://schema.org",
    "@type": seo.schemaType || "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    headline: name,
    description: seo.description[locale],
    abstract: seo.aiSummary[locale],
    inLanguage: locale,
    keywords: seo.keywords[locale],
    about: cmsSettings.searchProfile.primaryTopics[locale],
    isPartOf: { "@id": websiteId() },
    publisher: { "@id": organizationId() },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absoluteUrl(seo.socialImage || cmsSettings.defaultSeo.socialImage),
      caption: seo.socialImageAlt?.[locale] || name,
    },
  };
}

export function getPageStructuredData(
  seo: SeoContent,
  locale: Locale,
  fallbackPath = "/",
) {
  const page = getPageSchema(seo, locale, fallbackPath);
  const breadcrumb = breadcrumbSchema(
    seo.canonicalPath ?? fallbackPath,
    locale,
    seo.title[locale],
  );
  return breadcrumb ? [page, breadcrumb] : [page];
}

export function getProjectSchema(project: Project, locale: Locale) {
  if (!project.seo) throw new Error(`Missing SEO data for ${project.slug}`);
  const url = absoluteUrl(
    canonicalLocalizedPath(locale, `/portfolio/${project.slug}`),
  );
  return [
    {
      "@context": "https://schema.org",
      "@type": project.seo.schemaType || "CreativeWork",
      "@id": `${url}#project`,
      url,
      name: project.title[locale],
      headline: project.title[locale],
      description: project.seo.aiSummary[locale],
      abstract: project.seo.aiSummary[locale],
      image: project.image
        ? absoluteUrl(project.image)
        : absoluteUrl(cmsSettings.defaultSeo.socialImage),
      keywords: project.seo.keywords[locale],
      inLanguage: locale,
      creator: { "@id": organizationId() },
      dateCreated: project.year,
      ...(project.repositoryUrl
        ? { codeRepository: project.repositoryUrl }
        : {}),
      ...(project.externalUrl ? { sameAs: project.externalUrl } : {}),
    },
    ...getPageStructuredData(
      { ...project.seo, schemaType: "WebPage" },
      locale,
      `/portfolio/${project.slug}`,
    ),
  ];
}

function plainArticleBody(blocks: ArticleBlock[]) {
  return blocks
    .map((block) =>
      block.type === "list" ? block.items.join(" ") : block.text,
    )
    .join("\n\n");
}

export function getArticleSchema(article: Article, locale: Locale) {
  if (!article.seo) throw new Error(`Missing SEO data for ${article.slug}`);
  const url = absoluteUrl(
    canonicalLocalizedPath(locale, `/articles/${article.slug}`),
  );
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      url,
      headline: article.seo.title[locale],
      description: article.seo.aiSummary[locale],
      abstract: article.seo.aiSummary[locale],
      image: absoluteUrl(
        article.seo.socialImage || cmsSettings.defaultSeo.socialImage,
      ),
      datePublished: article.publishedAt,
      dateModified: article.publishedAt,
      inLanguage: locale === "ar" ? "ar" : "en",
      articleSection: article.category[locale],
      keywords: article.seo.keywords[locale],
      articleBody: plainArticleBody(article.blocks),
      author: {
        "@type": "Person",
        name: cmsSettings.searchProfile.founderName,
        url: cmsSettings.linkedinUrl,
      },
      publisher: { "@id": organizationId() },
      mainEntityOfPage: { "@id": `${url}#webpage` },
      citation: article.url,
    },
    ...getPageStructuredData(
      { ...article.seo, schemaType: "WebPage" },
      locale,
      `/articles/${article.slug}`,
    ),
  ];
}

export function getServiceListSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name:
      locale === "ar"
        ? "خدمات Pixel & Code"
        : "Pixel & Code services",
    itemListElement: cmsServices.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title[locale],
        description: service.description[locale],
        serviceType: service.eyebrow[locale],
        keywords: service.keywords?.[locale].join(", "),
        provider: { "@id": organizationId() },
        areaServed: cmsSettings.searchProfile.serviceAreas,
      },
    })),
  };
}
