"use client";

import { useState, type FormEvent } from "react";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { cmsPages } from "@/data/cms-pages";
import { EMAIL, LINKEDIN } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import { getPageStructuredData } from "@/lib/structured-data";

export function ContactPage({ locale }: { locale: Locale }) {
  const [submitted, setSubmitted] = useState(false);
  const content = cmsPages.contact;
  const labels = content.form.labels;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Project inquiry — ${String(data.get("company") || data.get("name") || "PIXEL & CODE website")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Business email: ${data.get("email")}`,
      `Company: ${data.get("company") || "Not provided"}`,
      `Project type: ${data.get("projectType")}`,
      `Budget / timeline: ${data.get("planning") || "Not provided"}`,
      "",
      String(data.get("description")),
    ].join("\n");
    setSubmitted(true);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <JsonLd data={getPageStructuredData(content.seo, locale)} />
      <PageIntro
        eyebrow={content.intro.eyebrow[locale]}
        title={content.intro.title[locale]}
        copy={content.intro.copy[locale]}
      />
      <section className="border-y border-line bg-surface py-16 sm:py-24">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-20">
          <aside>
            <p className="text-[10px] uppercase tracking-[.15em] text-accent">{content.direct.eyebrow[locale]}</p>
            <a href={`mailto:${EMAIL}`} className="mt-4 block text-xl font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"><bdi>{EMAIL}</bdi></a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-muted hover:text-ink">{content.direct.linkedinLabel[locale]}</a>
            <div className="mt-10 border-t border-line pt-6 text-sm leading-7 text-muted">
              {content.direct.locations.map((location) => (
                <p className="mt-2 first:mt-0" key={location.text.en}>{location.text[locale]}</p>
              ))}
            </div>
          </aside>
          <form onSubmit={submit} className="grid gap-5 rounded-xl border border-line bg-canvas p-5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-semibold text-ink">{labels.name[locale]}<input name="name" required className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent" /></label>
              <label className="text-xs font-semibold text-ink">{labels.email[locale]}<input name="email" type="email" required className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent" /></label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-semibold text-ink">{labels.company[locale]}<input name="company" className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent" /></label>
              <label className="text-xs font-semibold text-ink">{labels.projectType[locale]}
                <select name="projectType" required defaultValue="" className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent">
                  <option value="" disabled>{labels.selectArea[locale]}</option>
                  {content.form.projectOptions.map((option) => (
                    <option key={option.label.en}>{option.label[locale]}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="text-xs font-semibold text-ink">{labels.planning[locale]}<input name="planning" className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent" /></label>
            <label className="text-xs font-semibold text-ink">{labels.description[locale]}<textarea name="description" required rows={6} className="mt-2 w-full rounded-lg border border-line bg-raised p-4 text-sm font-normal text-ink outline-none focus:border-accent" /></label>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-xl text-[11px] leading-5 text-muted">
                {labels.privacy[locale]}
              </p>
              <button type="submit" className="min-h-12 rounded-lg bg-accent px-6 text-sm font-bold text-accent-ink">{labels.submit[locale]}</button>
            </div>
            {submitted && <p role="status" className="text-sm text-accent">{labels.submitted[locale]}</p>}
          </form>
        </div>
      </section>
    </>
  );
}
