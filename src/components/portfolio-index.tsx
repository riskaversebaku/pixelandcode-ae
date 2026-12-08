"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import type { Project } from "@/data/site-content";
import type { Locale } from "@/lib/i18n";

type Filter = "all" | Project["category"]["en"];

export function PortfolioIndex({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const isAr = locale === "ar";
  const [filter, setFilter] = useState<Filter>("all");
  const categories = useMemo(
    () => Array.from(new Set(projects.map((project) => project.category.en))),
    [projects],
  );
  const visible = filter === "all" ? projects : projects.filter((project) => project.category.en === filter);

  return (
    <>
      <div className="filter-bar">
        <div className="filter-labels">
          <button
            className={`filter-button ${filter === "all" ? "is-active" : ""}`}
            onClick={() => setFilter("all")}
            type="button"
          >
            {isAr ? "كل الأعمال" : "All work"}
          </button>
          {categories.map((category) => {
            const sample = projects.find((project) => project.category.en === category);
            return (
              <button
                className={`filter-button ${filter === category ? "is-active" : ""}`}
                key={category}
                onClick={() => setFilter(category)}
                type="button"
              >
                {sample?.category[locale]}
              </button>
            );
          })}
        </div>
        <span className="filter-count">
          {String(visible.length).padStart(2, "0")} {isAr ? "مشاريع" : "PROJECTS"}
        </span>
      </div>
      <div className="portfolio-grid">
        {visible.map((project, index) => (
          <ProjectCard index={index} key={project.slug} locale={locale} project={project} />
        ))}
      </div>
    </>
  );
}
