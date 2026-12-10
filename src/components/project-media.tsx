import { getLocalized, type Project } from "@/data/site-content";
import type { Locale } from "@/lib/i18n";

const mediaLabels = {
  production: { ar: "واجهة إنتاجية", en: "Production interface" },
  reference: { ar: "مرجع واجهة عامة", en: "Public interface reference" },
  concept: { ar: "تصور منتج", en: "Product concept" },
  contribution: { ar: "عمل ضمن المشروع", en: "Project contribution" },
  preview: { ar: "معاينة محلية تفاعلية", en: "Interactive local preview" },
} as const;

export function ProjectMedia({
  project,
  locale,
  loading = "lazy",
  fullSize = false,
  className = "",
}: {
  project: Project;
  locale: Locale;
  loading?: "eager" | "lazy";
  fullSize?: boolean;
  className?: string;
}) {
  const isAr = locale === "ar";
  const kind = project.image ? project.imageKind ?? "reference" : "preview";
  const label = mediaLabels[kind][locale];
  const title = getLocalized(locale, project.title);
  const src = project.image ?? `/projects/previews/${project.slug}-${locale}.webp`;
  const alt = project.image ? getLocalized(locale, project.imageAlt) : `${label}: ${title}`;

  const image = (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className="size-full object-contain"
    />
  );

  return (
    <figure className={`m-0 ${className}`}>
      <div className="aspect-video overflow-hidden rounded-lg border border-line bg-surface p-2 sm:p-3">
          {fullSize ? (
            <a href={src} target="_blank" rel="noopener noreferrer" className="block size-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent" aria-label={`${isAr ? "عرض الصورة بالحجم الكامل" : "View full-size image"}: ${title}`}>
              {image}
            </a>
          ) : image}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[9px] uppercase tracking-[0.12em] text-muted">
        <span>{label}</span>
        <span>{fullSize ? (isAr ? "عرض بالحجم الكامل ↗" : "View full size ↗") : project.client}</span>
      </figcaption>
    </figure>
  );
}
