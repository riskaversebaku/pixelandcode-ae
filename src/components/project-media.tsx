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
  const alt = getLocalized(locale, project.imageAlt);
  const title = getLocalized(locale, project.title);
  const task = getLocalized(locale, project.demoTask);
  const fitClass = project.imageFit === "contain" ? "object-contain" : "object-cover";
  const stageTone = project.imageBackground === "light" ? "bg-[#d8d5cf]" : "bg-[#151815]";

  const image = project.image ? (
    <img
      src={project.image}
      alt={alt}
      loading={loading}
      className={`size-full ${fitClass}`}
    />
  ) : (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_75%_20%,rgba(194,250,67,.13),transparent_32%),linear-gradient(145deg,#1b1f1b,#101210)] p-5 sm:p-7">
      <div className="flex h-full flex-col justify-between rounded-lg border border-white/10 bg-canvas/70 p-5 backdrop-blur-sm sm:p-7">
        <div className="flex items-center justify-between gap-4 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
          <span>{isAr ? "معاينة محلية" : "Local preview"}</span>
          <span>{isAr ? "بيانات تجريبية" : "Sample data"}</span>
        </div>
        <div>
          <p className="max-w-[18ch] text-2xl font-semibold leading-tight text-ink sm:text-3xl">{title}</p>
          <p className="mt-3 max-w-[42ch] text-xs leading-5 text-muted sm:text-sm sm:leading-6">{task}</p>
        </div>
        <div className="flex gap-2" aria-hidden="true">
          <span className="h-1.5 w-16 rounded-full bg-accent" />
          <span className="h-1.5 w-8 rounded-full bg-line-strong" />
          <span className="h-1.5 w-12 rounded-full bg-line-strong" />
        </div>
      </div>
    </div>
  );

  return (
    <figure className={`m-0 ${className}`}>
      <div className="rounded-xl border border-line-strong bg-[#111311] p-2 sm:p-3">
        <div className={`relative aspect-video overflow-hidden rounded-lg border border-white/5 ${stageTone}`}>
          {project.image && fullSize ? (
            <a href={project.image} target="_blank" rel="noopener noreferrer" className="block size-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" aria-label={`${isAr ? "عرض الصورة بالحجم الكامل" : "View full-size image"}: ${title}`}>
              {image}
            </a>
          ) : image}
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
        <span>{label}</span>
        <span>{project.year} · 16:9{fullSize && project.image ? (isAr ? " · اضغط للتكبير" : " · Select to enlarge") : ""}</span>
      </figcaption>
    </figure>
  );
}
