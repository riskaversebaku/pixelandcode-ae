"use client";

import {
  useCallback,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { useAnalyticsConsent } from "@/components/analytics-consent";
import { cmsPages } from "@/data/cms-pages";
import { EMAIL, LINKEDIN } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import { getPageStructuredData } from "@/lib/structured-data";
import {
  contactAnalyticsEvents,
  trackAnalyticsEvent,
} from "@/lib/analytics";

type SubmissionStatus =
  | "idle"
  | "submitting"
  | "success"
  | "error"
  | "fallback";

const contactEndpoint =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
  "https://pixelandcode-contact.pixelandcode.workers.dev";
const turnstileSiteKey =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
  "0x4AAAAAAGq_LgSTxkZitBpc";
export function ContactPage({ locale }: { locale: Locale }) {
  const { consent } = useAnalyticsConsent();
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileKey, setTurnstileKey] = useState(0);
  const startedAtRef = useRef(Date.now());
  const formStartedRef = useRef(false);
  const content = cmsPages.contact;
  const labels = content.form.labels;
  const directSubmissionEnabled = Boolean(contactEndpoint && turnstileSiteKey);

  const handleTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleTurnstileError = useCallback(() => {
    setTurnstileToken("");
    setStatus("error");
    trackAnalyticsEvent(
      "contact_form_error",
      {
        form_name: "contact",
        language: locale,
        error_code: "turnstile_unavailable",
      },
      consent,
    );
  }, [consent, locale]);

  function markFormStart() {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackAnalyticsEvent(
      "contact_form_start",
      {
        form_name: "contact",
        language: locale,
      },
      consent,
    );
  }

  function createEmailDraft(data: FormData) {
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
    setStatus("fallback");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const data = new FormData(form);

    if (!directSubmissionEnabled) {
      createEmailDraft(data);
      return;
    }

    if (!turnstileToken) {
      setStatus("error");
      trackAnalyticsEvent(
        "contact_form_error",
        {
          form_name: "contact",
          language: locale,
          error_code: "verification_required",
        },
        consent,
      );
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(String(contactEndpoint), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          projectType: data.get("projectType"),
          planning: data.get("planning"),
          description: data.get("description"),
          website: data.get("website"),
          startedAt: startedAtRef.current,
          turnstileToken,
          locale,
        }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || result.ok !== true) {
        throw new Error(result.error || "Submission failed");
      }

      const projectType = String(data.get("projectType") || "unknown");
      for (const analyticsEvent of contactAnalyticsEvents({
        outcome: "success",
        formName: "contact",
        language: locale,
        projectType,
      })) {
        trackAnalyticsEvent(
          analyticsEvent.event,
          analyticsEvent.params,
          consent,
        );
      }
      form.reset();
      setTurnstileToken("");
      setTurnstileKey((value) => value + 1);
      startedAtRef.current = Date.now();
      formStartedRef.current = false;
      setStatus("success");
    } catch {
      setTurnstileToken("");
      setTurnstileKey((value) => value + 1);
      setStatus("error");
      for (const analyticsEvent of contactAnalyticsEvents({
        outcome: "error",
        formName: "contact",
        language: locale,
        errorCode: "submission_failed",
      })) {
        trackAnalyticsEvent(
          analyticsEvent.event,
          analyticsEvent.params,
          consent,
        );
      }
    }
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
            <p className="text-[10px] uppercase tracking-[.15em] text-accent">
              {content.direct.eyebrow[locale]}
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-4 block text-xl font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
            >
              <bdi>{EMAIL}</bdi>
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm text-muted hover:text-ink"
            >
              {content.direct.linkedinLabel[locale]}
            </a>
            <div className="mt-10 border-t border-line pt-6 text-sm leading-7 text-muted">
              {content.direct.locations.map((location) => (
                <p className="mt-2 first:mt-0" key={location.text.en}>
                  {location.text[locale]}
                </p>
              ))}
            </div>
          </aside>
          <form
            onSubmit={submit}
            onFocus={markFormStart}
            className="grid gap-5 rounded-xl border border-line bg-canvas p-5 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-semibold text-ink">
                {labels.name[locale]}
                <input
                  name="name"
                  required
                  maxLength={120}
                  autoComplete="name"
                  className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent"
                />
              </label>
              <label className="text-xs font-semibold text-ink">
                {labels.email[locale]}
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={180}
                  autoComplete="email"
                  className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent"
                />
              </label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-semibold text-ink">
                {labels.company[locale]}
                <input
                  name="company"
                  maxLength={160}
                  autoComplete="organization"
                  className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent"
                />
              </label>
              <label className="text-xs font-semibold text-ink">
                {labels.projectType[locale]}
                <select
                  name="projectType"
                  required
                  defaultValue=""
                  className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent"
                >
                  <option value="" disabled>
                    {labels.selectArea[locale]}
                  </option>
                  {content.form.projectOptions.map((option) => (
                    <option key={option.label.en}>{option.label[locale]}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="text-xs font-semibold text-ink">
              {labels.planning[locale]}
              <input
                name="planning"
                maxLength={240}
                className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent"
              />
            </label>
            <label className="text-xs font-semibold text-ink">
              {labels.description[locale]}
              <textarea
                name="description"
                required
                minLength={20}
                maxLength={5000}
                rows={6}
                className="mt-2 w-full rounded-lg border border-line bg-raised p-4 text-sm font-normal text-ink outline-none focus:border-accent"
              />
            </label>
            <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              <label>
                Website
                <input
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>
            <input
              type="hidden"
              name="startedAt"
              value={startedAtRef.current}
              readOnly
            />
            {directSubmissionEnabled && (
              <TurnstileWidget
                key={turnstileKey}
                locale={locale}
                onToken={handleTurnstileToken}
                onError={handleTurnstileError}
              />
            )}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-xl text-[11px] leading-5 text-muted">
                {labels.privacy[locale]}
              </p>
              <button
                type="submit"
                disabled={
                  status === "submitting" ||
                  (directSubmissionEnabled && !turnstileToken)
                }
                className="min-h-12 rounded-lg bg-accent px-6 text-sm font-bold text-accent-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                {status === "submitting"
                  ? labels.sending[locale]
                  : directSubmissionEnabled
                    ? labels.submit[locale]
                    : labels.createEmail[locale]}
              </button>
            </div>
            <div aria-live="polite">
              {status === "success" && (
                <p role="status" className="text-sm text-accent">
                  {labels.submitted[locale]}
                </p>
              )}
              {status === "fallback" && (
                <p role="status" className="text-sm text-accent">
                  {labels.mailtoStatus[locale]}
                </p>
              )}
              {status === "error" && (
                <div role="alert" className="text-sm leading-6 text-muted">
                  <p>{labels.error[locale]}</p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="mt-2 inline-block font-semibold text-accent underline underline-offset-4"
                  >
                    {labels.fallback[locale]}
                  </a>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
