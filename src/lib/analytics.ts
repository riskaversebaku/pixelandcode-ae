export const CONSENT_STORAGE_KEY = "pixelcode_consent_v1";
export const CONSENT_CHANGE_EVENT = "pixelcode:consent-change";

export type AnalyticsEventName =
  | "page_view"
  | "service_view"
  | "portfolio_view"
  | "cta_click"
  | "contact_form_start"
  | "contact_form_submit"
  | "contact_form_error"
  | "generate_lead"
  | "email_click"
  | "phone_click"
  | "whatsapp_click"
  | "consultation_click"
  | "linkedin_click"
  | "outbound_click"
  | "language_change";

export type AnalyticsEventParams = {
  page_path?: string;
  service_name?: string;
  project_name?: string;
  cta_location?: string;
  form_name?: string;
  language?: string;
  destination_domain?: string;
  error_code?: string;
  lead_source?: string;
  project_type?: string;
  value?: number;
  currency?: string;
};

export type ConsentState = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

export type ConsentSignals = {
  analytics_storage: "granted" | "denied";
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
};

export type ContactAnalyticsInput = {
  outcome: "success" | "error";
  formName: string;
  language: string;
  projectType?: string;
  errorCode?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    clarity?: (...args: unknown[]) => void;
    __pixelCodeGtmLoaded?: boolean;
  }
}

export const deniedConsent: ConsentState = {
  necessary: true,
  analytics: false,
  marketing: false,
  updatedAt: new Date(0).toISOString(),
};

export function getConsentSignals(consent: ConsentState): ConsentSignals {
  return {
    analytics_storage: consent.analytics ? "granted" : "denied",
    ad_storage: consent.marketing ? "granted" : "denied",
    ad_user_data: consent.marketing ? "granted" : "denied",
    ad_personalization: consent.marketing ? "granted" : "denied",
  };
}

export function canTrack(consent: ConsentState) {
  return consent.analytics || consent.marketing;
}

export function resolveGtmId(
  explicitId: string | undefined,
  fallbackId: string | null | undefined,
) {
  return explicitId?.trim() || fallbackId?.trim() || "";
}

export function contactAnalyticsEvents(input: ContactAnalyticsInput) {
  if (input.outcome === "error") {
    return [
      {
        event: "contact_form_error" as const,
        params: {
          form_name: input.formName,
          language: input.language,
          error_code: input.errorCode || "submission_failed",
        },
      },
    ];
  }

  const projectType = input.projectType || "unknown";
  return [
    {
      event: "contact_form_submit" as const,
      params: {
        form_name: input.formName,
        language: input.language,
        project_type: projectType,
      },
    },
    {
      event: "generate_lead" as const,
      params: {
        form_name: input.formName,
        language: input.language,
        project_type: projectType,
        lead_source: "website_contact_form",
        currency: "AED",
        value: 0,
      },
    },
  ];
}

export function readStoredConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;

  try {
    const parsed = JSON.parse(
      window.localStorage.getItem(CONSENT_STORAGE_KEY) || "null",
    ) as Partial<ConsentState> | null;
    if (!parsed || typeof parsed !== "object") return null;

    return {
      necessary: true,
      analytics: parsed.analytics === true,
      marketing: parsed.marketing === true,
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function storeConsent(consent: ConsentState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
}

export function sanitizePagePath(value: string) {
  try {
    const url = new URL(value, "https://pixelandcode.ae");
    return url.pathname.slice(0, 300);
  } catch {
    return "/";
  }
}

export function sanitizeAnalyticsParams(
  params: AnalyticsEventParams,
): AnalyticsEventParams {
  const allowedStringKeys = [
    "service_name",
    "project_name",
    "cta_location",
    "form_name",
    "language",
    "destination_domain",
    "error_code",
    "lead_source",
    "project_type",
    "currency",
  ] as const;
  const safe: AnalyticsEventParams = {};

  if (params.page_path) safe.page_path = sanitizePagePath(params.page_path);

  for (const key of allowedStringKeys) {
    const value = params[key];
    if (typeof value === "string" && value.trim()) {
      safe[key] = value.trim().slice(0, 160);
    }
  }

  if (
    typeof params.value === "number" &&
    Number.isFinite(params.value) &&
    params.value >= 0
  ) {
    safe.value = params.value;
  }

  return safe;
}

export function pushConsentSignals(consent: ConsentState) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const signals = getConsentSignals(consent);

  window.dataLayer.push(["consent", "default", signals]);
  window.dataLayer.push(["consent", "update", signals]);
  window.dataLayer.push({
    event: "consent_update",
    analytics_consent: consent.analytics ? "granted" : "denied",
    marketing_consent: consent.marketing ? "granted" : "denied",
  });

  if (window.clarity) {
    window.clarity("consentv2", {
      ad_Storage: signals.ad_storage,
      analytics_Storage: signals.analytics_storage,
    });
    return;
  }

  if (typeof MutationObserver === "undefined") return;

  const observer = new MutationObserver(() => {
    if (!window.clarity) return;
    window.clarity("consentv2", {
      ad_Storage: signals.ad_storage,
      analytics_Storage: signals.analytics_storage,
    });
    observer.disconnect();
  });

  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.setTimeout(() => observer.disconnect(), 15_000);
}

export function trackAnalyticsEvent(
  event: AnalyticsEventName,
  params: AnalyticsEventParams,
  consent: ConsentState,
) {
  if (typeof window === "undefined" || !canTrack(consent)) return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...sanitizeAnalyticsParams(params),
    event_id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
  });
}

export function destinationDomain(href: string) {
  try {
    return new URL(href).hostname.replace(/^www\./, "").slice(0, 160);
  } catch {
    return "";
  }
}
