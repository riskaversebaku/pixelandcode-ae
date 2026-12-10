"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

export function ComponentSystemDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [state, setState] = useState<"default" | "hover" | "disabled">("default");
  const [resetKey, setResetKey] = useState(0);
  const height = density === "compact" ? "h-9 px-3 text-xs" : "h-12 px-5 text-sm";
  const stateClass = state === "disabled" ? "cursor-not-allowed border-line bg-raised text-muted opacity-60" : state === "hover" ? "border-accent bg-accent text-accent-ink" : "border-line-strong bg-canvas text-ink";

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "نظام مكونات قابل للفحص" : "Inspect a component system"}
      task={isAr ? "غيّر الكثافة والحالة لمشاهدة التأثير المباشر." : "Change density and state to inspect the resulting interface."}
      onReset={() => { setDensity("comfortable"); setState("default"); setResetKey((value) => value + 1); }}
    >
      <div key={resetKey} className="grid gap-5 md:grid-cols-[1fr_1fr]">
        <div className="flex flex-wrap gap-2">
          {(["comfortable", "compact"] as const).map((item) => <DemoButton key={item} active={density === item} onClick={() => setDensity(item)}>{isAr ? item === "compact" ? "مضغوط" : "مريح" : item}</DemoButton>)}
          {(["default", "hover", "disabled"] as const).map((item) => <DemoButton key={item} active={state === item} onClick={() => setState(item)}>{isAr ? { default: "افتراضي", hover: "تمرير", disabled: "معطل" }[item] : item}</DemoButton>)}
        </div>
        <div className="grid min-h-44 place-items-center rounded-lg border border-line bg-raised p-5">
          <button disabled={state === "disabled"} className={`rounded-lg border font-semibold transition ${height} ${stateClass}`}>
            {isAr ? "إجراء أساسي" : "Primary action"}
          </button>
        </div>
      </div>
      <DemoStatus><bdi dir="ltr" className="font-mono text-xs">density={density} · state={state}</bdi></DemoStatus>
    </DemoFrame>
  );
}
