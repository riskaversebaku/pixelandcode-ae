"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const scenarios = {
  access: {
    label: { ar: "طلب صلاحية", en: "Access request" },
    steps: [
      { system: "CRM", text: { ar: "التحقق من العميل", en: "Identity matched" } },
      { system: "Policy", text: { ar: "التحقق من الصلاحية", en: "Policy checked" } },
      { system: "Human", text: { ar: "بانتظار موافقة", en: "Approval required" } },
    ],
  },
  refund: {
    label: { ar: "مراجعة استرداد", en: "Refund review" },
    steps: [
      { system: "Orders", text: { ar: "استرجاع الطلب", en: "Order retrieved" } },
      { system: "Policy", text: { ar: "حساب الاستحقاق", en: "Eligibility checked" } },
      { system: "Finance", text: { ar: "جاهز بعد الموافقة", en: "Queued for approval" } },
    ],
  },
};

export function AgentTraceDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [scenario, setScenario] = useState<keyof typeof scenarios>("access");
  const [step, setStep] = useState(0);
  const current = scenarios[scenario];

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "تتبّع وكيل تشغيلي" : "Trace an operations agent"}
      task={isAr ? "اختر طلباً وتقدّم خلال المراحل الثلاث المحددة." : "Choose a request and step through its three predefined stages."}
      onReset={() => { setScenario("access"); setStep(0); }}
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(scenarios) as Array<keyof typeof scenarios>).map((key) => <DemoButton key={key} active={scenario === key} onClick={() => { setScenario(key); setStep(0); }}>{scenarios[key].label[locale]}</DemoButton>)}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {current.steps.map((item, index) => (
          <div key={item.system} className={`rounded-lg border p-4 ${index <= step ? "border-accent/70 bg-accent/5" : "border-line bg-raised"}`}>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">{item.system}</span>
            <p className="mt-2 text-sm text-ink">{item.text[locale]}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <DemoButton onClick={() => setStep((value) => Math.min(value + 1, 2))}>{isAr ? "الخطوة التالية" : "Next stage"}</DemoButton>
      </div>
      <DemoStatus>{isAr ? `المرحلة ${step + 1} من 3 · بيئة محاكاة فقط.` : `Stage ${step + 1} of 3 · simulation only.`}</DemoStatus>
    </DemoFrame>
  );
}
