"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const plans = {
  essential: { premium: 740, cover: 50000, excess: 500 },
  balanced: { premium: 980, cover: 100000, excess: 250 },
  complete: { premium: 1280, cover: 200000, excess: 125 },
};

export function InsuranceDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [plan, setPlan] = useState<keyof typeof plans>("balanced");
  const [resetKey, setResetKey] = useState(0);
  const data = plans[plan];

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "ملخص تغطية تجريبي" : "Sample coverage summary"}
      task={isAr ? "اختر مستوى تغطية لمراجعة الملخص. لا نطلب أي بيانات شخصية." : "Choose a coverage level to review the summary. No personal data is collected."}
      onReset={() => { setPlan("balanced"); setResetKey((value) => value + 1); }}
    >
      <div key={resetKey} className="grid gap-5 md:grid-cols-[.85fr_1.15fr]">
        <div className="grid gap-2">
          {(Object.keys(plans) as Array<keyof typeof plans>).map((key) => (
            <DemoButton key={key} active={plan === key} onClick={() => setPlan(key)}>
              {isAr ? { essential: "أساسي", balanced: "متوازن", complete: "شامل" }[key] : { essential: "Essential", balanced: "Balanced", complete: "Complete" }[key]}
            </DemoButton>
          ))}
        </div>
        <div className="rounded-lg border border-line bg-raised p-5">
          <dl className="grid grid-cols-3 gap-2 text-center">
            <div><dt className="text-[10px] uppercase tracking-[0.1em] text-muted">{isAr ? "القسط" : "Premium"}</dt><dd className="mt-1 font-semibold text-ink">AED {data.premium}</dd></div>
            <div><dt className="text-[10px] uppercase tracking-[0.1em] text-muted">{isAr ? "التغطية" : "Cover"}</dt><dd className="mt-1 font-semibold text-ink">AED {data.cover.toLocaleString("en-GB")}</dd></div>
            <div><dt className="text-[10px] uppercase tracking-[0.1em] text-muted">{isAr ? "التحمل" : "Excess"}</dt><dd className="mt-1 font-semibold text-ink">AED {data.excess}</dd></div>
          </dl>
          <DemoStatus>{isAr ? "هذا ملخص توضيحي وليس عرض تأمين فعلياً." : "This is an illustrative summary, not a real insurance quote."}</DemoStatus>
        </div>
      </div>
    </DemoFrame>
  );
}
