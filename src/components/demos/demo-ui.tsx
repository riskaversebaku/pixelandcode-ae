"use client";

import { useId, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";

export function DemoFrame({
  title,
  task,
  locale,
  children,
  onReset,
}: {
  title: string;
  task: string;
  locale: Locale;
  children: ReactNode;
  onReset: () => void;
}) {
  return (
    <div className="rounded-xl border border-line-strong/70 bg-surface p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
            {locale === "ar" ? "معاينة تفاعلية · بيانات تجريبية" : "Interactive preview · sample data"}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-ink">{title}</h3>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">{task}</p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="min-h-11 rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink transition hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {locale === "ar" ? "إعادة الضبط" : "Reset preview"}
        </button>
      </div>
      {children}
    </div>
  );
}

export function DemoButton({
  children,
  active = false,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      {...props}
      className={`min-h-11 rounded-lg border px-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className} ${
        active
          ? "border-accent bg-accent text-accent-ink"
          : "border-line-strong bg-transparent text-ink hover:border-accent"
      }`}
    >
      {children}
    </button>
  );
}

export function DemoStatus({ children }: { children: ReactNode }) {
  return (
    <p aria-live="polite" className="mt-4 rounded-lg border border-line bg-raised px-4 py-3 text-sm text-ink">
      {children}
    </p>
  );
}

export function useDemoReset(initial = 0) {
  const [resetToken, setResetToken] = useState(initial);
  return {
    resetToken,
    reset: () => setResetToken((value) => value + 1),
  };
}

export function DemoLabel({ children }: { children: ReactNode }) {
  const id = useId();
  return <span id={id} className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-muted">{children}</span>;
}
