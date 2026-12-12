"use client";

import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { localizedPath, type Locale } from "@/lib/i18n";
import {
  CONSENT_CHANGE_EVENT,
  deniedConsent,
  readStoredConsent,
  storeConsent,
  type ConsentState,
} from "@/lib/analytics";

type ConsentContextValue = {
  consent: ConsentState;
  loaded: boolean;
  saveConsent: (preferences: {
    analytics: boolean;
    marketing: boolean;
  }) => void;
  openPreferences: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useAnalyticsConsent() {
  const value = useContext(ConsentContext);
  if (!value) {
    throw new Error("useAnalyticsConsent must be used inside AnalyticsConsentProvider");
  }
  return value;
}

export function AnalyticsConsentProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const [consent, setConsent] = useState<ConsentState>(deniedConsent);
  const [loaded, setLoaded] = useState(false);
  const [hasDecision, setHasDecision] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(false);
  const [draftMarketing, setDraftMarketing] = useState(false);
  const isAr = locale === "ar";

  useEffect(() => {
    const stored = readStoredConsent();
    if (stored) {
      setConsent(stored);
      setDraftAnalytics(stored.analytics);
      setDraftMarketing(stored.marketing);
      setHasDecision(true);
    }
    setLoaded(true);

    function syncConsent() {
      const next = readStoredConsent();
      if (next) {
        setConsent(next);
        setDraftAnalytics(next.analytics);
        setDraftMarketing(next.marketing);
        setHasDecision(true);
      }
    }

    window.addEventListener(CONSENT_CHANGE_EVENT, syncConsent);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, syncConsent);
  }, []);

  function saveConsent(preferences: {
    analytics: boolean;
    marketing: boolean;
  }) {
    const next: ConsentState = {
      necessary: true,
      analytics: preferences.analytics,
      marketing: preferences.marketing,
      updatedAt: new Date().toISOString(),
    };
    setConsent(next);
    setDraftAnalytics(next.analytics);
    setDraftMarketing(next.marketing);
    setHasDecision(true);
    setPreferencesOpen(false);
    storeConsent(next);
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
  }

  const value = useMemo(
    () => ({
      consent,
      loaded,
      saveConsent,
      openPreferences: () => {
        setDraftAnalytics(consent.analytics);
        setDraftMarketing(consent.marketing);
        setPreferencesOpen(true);
      },
    }),
    [consent, loaded],
  );

  const visible = loaded && (!hasDecision || preferencesOpen);
  const copy = isAr
    ? {
        title: "إعدادات الخصوصية",
        copy: "نستخدم التخزين الضروري لتشغيل الموقع. ويمكنك السماح بتحليلات الزيارة أو أدوات التسويق.",
        accept: "قبول الكل",
        reject: "رفض الكل",
        customize: "تخصيص",
        save: "حفظ الاختيارات",
        necessary: "ضروري",
        necessaryCopy: "مطلوب لتشغيل الموقع والموافقة وتفضيلات اللغة.",
        analytics: "التحليلات",
        analyticsCopy: "يساعدنا على فهم الزيارات واستخدام الصفحات عبر GA4 وMicrosoft Clarity.",
        marketing: "التسويق",
        marketingCopy: "يسمح بقياس حملات Google Ads والإعلانات المرتبطة بها.",
        privacy: "سياسة الخصوصية",
        cookies: "سياسة ملفات تعريف الارتباط",
      }
    : {
        title: "Privacy settings",
        copy: "We use necessary storage to run this website. You can separately allow analytics or marketing tools.",
        accept: "Accept all",
        reject: "Reject all",
        customize: "Customize",
        save: "Save preferences",
        necessary: "Necessary",
        necessaryCopy: "Required for the website, consent storage and language preferences.",
        analytics: "Analytics",
        analyticsCopy: "Helps us understand visits and page usage through GA4 and Microsoft Clarity.",
        marketing: "Marketing",
        marketingCopy: "Allows Google Ads campaign and related advertising measurement.",
        privacy: "Privacy policy",
        cookies: "Cookie policy",
      };

  return (
    <ConsentContext.Provider value={value}>
      {children}
      {visible && (
        <aside
          aria-label={copy.title}
          className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-3xl rounded-xl border border-line-strong bg-canvas/98 p-5 text-ink shadow-[0_24px_80px_rgba(0,0,0,.55)] backdrop-blur-xl sm:inset-x-6 sm:bottom-6 sm:p-6"
        >
          <div className="flex flex-col gap-5">
            <div>
              <h2 className="text-lg font-semibold">{copy.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{copy.copy}</p>
            </div>

            {preferencesOpen && (
              <div className="grid gap-3">
                <label className="flex items-start gap-3 rounded-lg border border-line bg-raised p-4">
                  <input type="checkbox" checked disabled className="mt-1 accent-[var(--brand-red)]" />
                  <span>
                    <strong className="block text-sm">{copy.necessary}</strong>
                    <span className="mt-1 block text-xs leading-5 text-muted">{copy.necessaryCopy}</span>
                  </span>
                </label>
                <label className="flex items-start gap-3 rounded-lg border border-line bg-raised p-4">
                  <input
                    type="checkbox"
                    checked={draftAnalytics}
                    onChange={(event) => setDraftAnalytics(event.target.checked)}
                    className="mt-1 accent-[var(--brand-red)]"
                  />
                  <span>
                    <strong className="block text-sm">{copy.analytics}</strong>
                    <span className="mt-1 block text-xs leading-5 text-muted">{copy.analyticsCopy}</span>
                  </span>
                </label>
                <label className="flex items-start gap-3 rounded-lg border border-line bg-raised p-4">
                  <input
                    type="checkbox"
                    checked={draftMarketing}
                    onChange={(event) => setDraftMarketing(event.target.checked)}
                    className="mt-1 accent-[var(--brand-red)]"
                  />
                  <span>
                    <strong className="block text-sm">{copy.marketing}</strong>
                    <span className="mt-1 block text-xs leading-5 text-muted">{copy.marketingCopy}</span>
                  </span>
                </label>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => saveConsent({ analytics: true, marketing: true })}
                className="min-h-11 rounded-lg bg-accent px-5 text-sm font-bold text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {copy.accept}
              </button>
              <button
                type="button"
                onClick={() => saveConsent({ analytics: false, marketing: false })}
                className="min-h-11 rounded-lg border border-line-strong px-5 text-sm font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {copy.reject}
              </button>
              {!preferencesOpen ? (
                <button
                  type="button"
                  onClick={() => setPreferencesOpen(true)}
                  className="min-h-11 px-3 text-sm font-semibold text-muted underline underline-offset-4 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {copy.customize}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => saveConsent({ analytics: draftAnalytics, marketing: draftMarketing })}
                  className="min-h-11 rounded-lg border border-line-strong px-5 text-sm font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {copy.save}
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-xs">
              <Link href={localizedPath(locale, "/privacy")} className="underline underline-offset-4 hover:text-accent">
                {copy.privacy}
              </Link>
              <Link href={localizedPath(locale, "/cookie-policy")} className="underline underline-offset-4 hover:text-accent">
                {copy.cookies}
              </Link>
            </div>
          </div>
        </aside>
      )}
    </ConsentContext.Provider>
  );
}
