"use client";

import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useState,
  type ComponentType,
  type ErrorInfo,
  type ReactNode,
} from "react";
import type { DemoKey } from "@/data/site-content";
import type { Locale } from "@/lib/i18n";

const demos: Record<DemoKey, ComponentType<{ locale: Locale }>> = {
  booking: lazy(() => import("./demos/questerland-demo").then((module) => ({ default: module.QuesterlandDemo }))),
  bracelet: lazy(() => import("./demos/pandora-demo").then((module) => ({ default: module.PandoraDemo }))),
  "vehicle-compare": lazy(() => import("./demos/vehicle-compare-demo").then((module) => ({ default: module.VehicleCompareDemo }))),
  "finance-period": lazy(() => import("./demos/finance-demo").then((module) => ({ default: module.FinanceDemo }))),
  "enterprise-finance-dashboard": lazy(() => import("./demos/novartis-dashboard-demo").then((module) => ({ default: module.NovartisDashboardDemo }))),
  "insurance-cover": lazy(() => import("./demos/insurance-demo").then((module) => ({ default: module.InsuranceDemo }))),
  "component-system": lazy(() => import("./demos/component-system-demo").then((module) => ({ default: module.ComponentSystemDemo }))),
  "agent-trace": lazy(() => import("./demos/agent-trace-demo").then((module) => ({ default: module.AgentTraceDemo }))),
  "property-approval": lazy(() => import("./demos/property-approval-demo").then((module) => ({ default: module.PropertyApprovalDemo }))),
  "property-portfolio": lazy(() => import("./demos/property-portfolio-demo").then((module) => ({ default: module.PropertyPortfolioDemo }))),
  "reliability-lab": lazy(() => import("./demos/reliability-demo").then((module) => ({ default: module.ReliabilityDemo }))),
  "users-widget": lazy(() => import("./demos/users-widget-demo").then((module) => ({ default: module.UsersWidgetDemo }))),
  crud: lazy(() => import("./demos/crud-demo").then((module) => ({ default: module.CrudDemo }))),
  "dvd-rental": lazy(() => import("./demos/dvd-demo").then((module) => ({ default: module.DvdDemo }))),
};

class DemoErrorBoundary extends Component<{ locale: Locale; onRetry: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Interactive demo failed", error, info);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="rounded-xl border border-[#ff9f5a]/60 bg-surface p-6 text-ink">
        <p className="font-semibold">{this.props.locale === "ar" ? "تعذر تحميل المعاينة التفاعلية." : "The interactive preview could not load."}</p>
        <p className="mt-2 text-sm text-muted">{this.props.locale === "ar" ? "يبقى وصف المشروع والصور متاحاً. يمكنك إعادة المحاولة." : "The project description and imagery remain available. You can retry."}</p>
        <button type="button" onClick={() => { this.setState({ failed: false }); this.props.onRetry(); }} className="mt-4 min-h-11 rounded-lg bg-accent px-4 text-sm font-semibold text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
          {this.props.locale === "ar" ? "إعادة المحاولة" : "Retry preview"}
        </button>
      </div>
    );
  }
}

export function ProjectDemo({ demoKey, locale }: { demoKey: DemoKey; locale: Locale }) {
  const Component = demos[demoKey];
  const [simulatedError, setSimulatedError] = useState(false);

  useEffect(() => {
    setSimulatedError(new URLSearchParams(window.location.search).get("demoError") === "1");
  }, []);

  if (simulatedError) {
    return (
      <div role="alert" className="rounded-xl border border-[#ff9f5a]/60 bg-surface p-6 text-ink">
        <p className="font-semibold">{locale === "ar" ? "تعذر تحميل وحدة المعاينة." : "The preview module could not load."}</p>
        <p className="mt-2 text-sm text-muted">{locale === "ar" ? "بيانات المشروع والصور محفوظة. أزل معامل الخطأ أو أعد المحاولة." : "The project content and image are retained. Clear the test error or retry."}</p>
        <button
          type="button"
          onClick={() => {
            const url = new URL(window.location.href);
            url.searchParams.delete("demoError");
            window.history.replaceState(null, "", url);
            setSimulatedError(false);
          }}
          className="mt-4 min-h-11 rounded-lg bg-accent px-4 text-sm font-semibold text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {locale === "ar" ? "إعادة المحاولة" : "Retry preview"}
        </button>
      </div>
    );
  }

  return (
    <DemoErrorBoundary locale={locale} onRetry={() => window.location.reload()}>
      <Suspense fallback={<div className="min-h-64 animate-pulse rounded-xl border border-line bg-surface" aria-label={locale === "ar" ? "جارٍ تحميل المعاينة" : "Loading preview"} />}>
        <Component locale={locale} />
      </Suspense>
    </DemoErrorBoundary>
  );
}
