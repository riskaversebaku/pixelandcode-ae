import { getLocalized, type Project } from "@/data/site-content";
import { cmsSettings } from "@/lib/cms-settings";
import type { Locale } from "@/lib/i18n";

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
  const labels = cmsSettings.listingLabels;
  const kind = project.image ? project.imageKind ?? "reference" : "preview";
  const label = cmsSettings.mediaLabels[kind][locale];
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
            <a href={src} target="_blank" rel="noopener noreferrer" className="block size-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent" aria-label={`${labels.viewFullImage[locale]}: ${title}`}>
              {image}
            </a>
          ) : image}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[9px] uppercase tracking-[0.12em] text-muted">
        <span>{label}</span>
        <span>{fullSize ? labels.viewFullSize[locale] : project.client}</span>
      </figcaption>
    </figure>
  );
}
