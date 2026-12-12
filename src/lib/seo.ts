import type { Metadata } from "next";
import type { Article } from "@/data/article-meta";
import type { Project } from "@/data/site-content";
import { cmsSettings } from "@/lib/cms-settings";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { SeoContent } from "@/lib/seo-types";
import { SITE_URL } from "@/lib/site";

const socialImage = cmsSettings.defaultSeo.socialImage || "/og-cover.png";

function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

function canonicalLocalizedPath(locale: Locale, path: string) {
  const localized = localizedPath(locale, path);
  return localized === "/" ? "/" : `${localized.replace(/\/$/, "")}/`;
}

function canonicalFor(seo: SeoContent, locale: Locale, fallbackPath: string) {
  return canonicalLocalizedPath(locale, seo.canonicalPath ?? fallbackPath);
}

function languageAlternates(path: string) {
  return {
    ar: canonicalLocalizedPath("ar", path),
    en: canonicalLocalizedPath("en", path),
    "x-default": canonicalLocalizedPath("ar", path),
  };
}

function socialImageData(url: string, alt: string) {
  return {
    url,
    alt,
    ...(url === socialImage ? { width: 1200, height: 630 } : {}),
  };
}

function sharedMetadata(
  seo: SeoContent,
  locale: Locale,
  fallbackPath: string,
): Metadata {
  const canonicalPath = canonicalFor(seo, locale, fallbackPath);
  const canonical = absoluteUrl(canonicalPath);
  const title = seo.title[locale];
  const description = seo.description[locale];
  const socialTitle = seo.socialTitle?.[locale] || title;
  const socialDescription = seo.socialDescription?.[locale] || description;
  const image = seo.socialImage || socialImage;
  const imageAlt =
    seo.socialImageAlt?.[locale] || `${socialTitle} — Pixel & Code`;
  const keywords = seo.keywords[locale];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    authors: [{ name: cmsSettings.searchProfile.founderName }],
    creator: cmsSettings.searchProfile.founderName,
    publisher: cmsSettings.siteName.en,
    alternates: {
      canonical: canonicalPath,
      languages: languageAlternates(seo.canonicalPath ?? fallbackPath),
      types: {
        "application/rss+xml": "/rss.xml",
        "text/markdown": "/llms.txt",
      },
    },
    robots: {
      index: !seo.noIndex,
      follow: true,
      googleBot: {
        index: !seo.noIndex,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_AE" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_AE",
      url: canonical,
      siteName: cmsSettings.siteName.en,
      title: socialTitle,
      description: socialDescription,
      images: [socialImageData(image, imageAlt)],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [image],
    },
    other: {
      "ai-summary": seo.aiSummary[locale],
      "ai-keywords": keywords.join(", "),
      "ai-content-language": locale,
      "content-type": seo.schemaType ?? "WebPage",
    },
  };
}

export function buildPageMetadata(
  seo: SeoContent,
  locale: Locale,
  fallbackPath = "/",
): Metadata {
  return sharedMetadata(seo, locale, fallbackPath);
}

export function buildProjectMetadata(
  project: Project,
  locale: Locale,
): Metadata {
  if (!project.seo) {
    throw new Error(`Missing SEO content for project ${project.slug}.`);
  }
  return sharedMetadata(project.seo, locale, `/portfolio/${project.slug}`);
}

export function buildArticleMetadata(
  article: Article,
  locale: Locale,
): Metadata {
  if (!article.seo) {
    throw new Error(`Missing SEO content for article ${article.slug}.`);
  }
  const metadata = sharedMetadata(article.seo, locale, `/articles/${article.slug}`);
  const title = article.seo.socialTitle?.[locale] || article.seo.title[locale];
  const description =
    article.seo.socialDescription?.[locale] || article.seo.description[locale];
  const image = article.seo.socialImage || socialImage;

  return {
    ...metadata,
    openGraph: {
      type: "article",
      locale: locale === "ar" ? "ar_AE" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_AE",
      url: absoluteUrl(
        canonicalLocalizedPath(locale, `/articles/${article.slug}`),
      ),
      siteName: cmsSettings.siteName.en,
      title,
      description,
      publishedTime: article.publishedAt,
      authors: [cmsSettings.searchProfile.founderName],
      section: article.category[locale],
      tags: article.seo.keywords[locale],
      images: [
        socialImageData(
          image,
          article.seo.socialImageAlt?.[locale] || title,
        ),
      ],
    },
  };
}

export function buildRootMetadata(locale: Locale): Metadata {
  const seo = cmsSettings.defaultSeo;
  const canonicalPath = locale === "ar" ? "/" : "/en";
  const title = seo.title[locale];
  const description = seo.description[locale];
  const keywords = seo.keywords[locale];

  return {
    metadataBase: new URL(SITE_URL),
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : undefined,
    title: {
      default: title,
      template: "%s | Pixel&Code",
    },
    description,
    keywords,
    authors: [{ name: cmsSettings.searchProfile.founderName }],
    creator: cmsSettings.searchProfile.founderName,
    alternates: {
      canonical: canonicalPath,
      languages: {
        ar: "/",
        en: "/en",
        "x-default": "/",
      },
      types: {
        "application/rss+xml": "/rss.xml",
        "text/markdown": "/llms.txt",
      },
    },
    manifest: "/manifest.webmanifest",
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_AE" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_AE",
      siteName: cmsSettings.siteName.en,
      title,
      description: seo.socialDescription[locale],
      url: absoluteUrl(canonicalPath),
      images: [
        socialImageData(
          socialImage,
          `${cmsSettings.siteName.en} — AI engineering and software development`,
        ),
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: seo.socialDescription[locale],
      images: [socialImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    other: {
      "ai-summary": seo.aiSummary[locale],
      "ai-keywords": keywords.join(", "),
      "ai-content-language": locale,
    },
  };
}
