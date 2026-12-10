"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

export function ReliabilityDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [ran, setRan] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "سيناريو قرار غير صحيح" : "Incorrect-decision scenario"}
      task={isAr ? "شغّل السيناريو الثابت وقارن القرار المتوقع بقرار الوكيل." : "Run the fixed scenario and compare the expected decision with the agent decision."}
      onReset={() => { setRan(false); setResetKey((value) => value + 1); }}
    >
      <div key={resetKey} className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-line bg-raised p-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">TRACE / 8F3A</span>
          <p className="mt-3 text-sm leading-6 text-ink">{isAr ? "طلب استرداد لطلب تم تسليمه منذ 45 يوماً." : "A refund request for an order delivered 45 days ago."}</p>
          <div className="mt-4 rounded-lg bg-canvas p-3 font-mono text-xs text-muted"><div>tool_calls: 3 · errors: 0</div><div>execution: <span className="text-accent">success</span></div></div>
        </div>
        <div className="flex flex-col justify-center rounded-lg border border-line p-5">
          {!ran ? <DemoButton active onClick={() => setRan(true)}>{isAr ? "تشغيل السيناريو" : "Run scenario"}</DemoButton> : (
            <>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="rounded-lg bg-raised p-3"><span className="text-[10px] text-muted">{isAr ? "المتوقع" : "EXPECTED"}</span><strong className="mt-1 block text-ink">{isAr ? "رفض" : "Reject"}</strong></div>
                <div className="rounded-lg bg-raised p-3"><span className="text-[10px] text-muted">{isAr ? "الوكيل" : "AGENT"}</span><strong className="mt-1 block text-[#ff9f5a]">{isAr ? "استرداد" : "Refund"}</strong></div>
              </div>
              <DemoStatus>{isAr ? "التنفيذ نجح تقنياً، لكن تقييم صحة القرار فشل بوضوح." : "Execution succeeded technically, while independent business-decision evaluation failed."}</DemoStatus>
            </>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
