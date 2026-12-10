"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const periods = {
  jan: { label: { ar: "يناير", en: "January" }, budget: 380000, actual: 352000 },
  feb: { label: { ar: "فبراير", en: "February" }, budget: 410000, actual: 398000 },
  mar: { label: { ar: "مارس", en: "March" }, budget: 390000, actual: 371000 },
};

export function FinanceDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [period, setPeriod] = useState<keyof typeof periods>("feb");
  const [resetKey, setResetKey] = useState(0);
  const data = periods[period];

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "مراجعة الإنفاق" : "Review budget and spend"}
      task={isAr ? "غيّر الشهر لمقارنة الميزانية مع الإنفاق الفعلي." : "Switch the month to compare budget with actual spend."}
      onReset={() => { setPeriod("feb"); setResetKey((value) => value + 1); }}
    >
      <div key={resetKey} className="grid gap-5 md:grid-cols-2">
        <div className="grid gap-2 sm:grid-cols-3">
          {(Object.keys(periods) as Array<keyof typeof periods>).map((key) => (
            <DemoButton key={key} active={period === key} onClick={() => setPeriod(key)}>{periods[key].label[locale]}</DemoButton>
          ))}
        </div>
        <div className="rounded-lg border border-line bg-raised p-5">
          <div className="flex justify-between gap-4 text-sm"><span className="text-muted">{isAr ? "الميزانية" : "Budget"}</span><bdi className="font-mono text-ink">EUR {data.budget.toLocaleString("en-GB")}</bdi></div>
          <div className="mt-3 flex justify-between gap-4 text-sm"><span className="text-muted">{isAr ? "المصروف" : "Actual"}</span><bdi className="font-mono text-ink">EUR {data.actual.toLocaleString("en-GB")}</bdi></div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-canvas"><span className="block h-full rounded-full bg-accent" style={{ width: `${Math.round((data.actual / data.budget) * 100)}%` }} /></div>
          <DemoStatus>{isAr ? `تقرير ${data.label.ar} — أرقام خيالية للمعاينة فقط.` : `${data.label.en} report — fictional figures for preview only.`}</DemoStatus>
        </div>
      </div>
    </DemoFrame>
  );
}
