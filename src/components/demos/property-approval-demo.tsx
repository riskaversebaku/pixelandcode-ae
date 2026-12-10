"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

export function PropertyApprovalDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [decision, setDecision] = useState<"pending" | "approved" | "deferred">("pending");

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "مراجعة طلب صيانة" : "Review a maintenance request"}
      task={isAr ? "وافق أو أجّل الطلب لمشاهدة الخطوة التالية وسجل التدقيق." : "Approve or defer the request to see the next step and audit entry."}
      onReset={() => setDecision("pending")}
    >
      <div className="grid gap-4 md:grid-cols-[1fr_.8fr]">
        <div className="rounded-lg border border-line bg-raised p-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">REQUEST #1042</span>
          <h4 className="mt-3 text-lg font-semibold text-ink">{isAr ? "توقف نظام التدفئة · شقة 18B" : "Heating failure · Apartment 18B"}</h4>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div><dt className="text-muted">{isAr ? "العقار" : "Property"}</dt><dd className="mt-1 text-ink">Marina Heights</dd></div>
            <div><dt className="text-muted">{isAr ? "الأولوية" : "Priority"}</dt><dd className="mt-1 text-accent">{isAr ? "عالية" : "High"}</dd></div>
            <div><dt className="text-muted">{isAr ? "المقاول" : "Vendor"}</dt><dd className="mt-1 text-ink">CoolAir Services</dd></div>
            <div><dt className="text-muted">{isAr ? "التقدير" : "Estimate"}</dt><dd className="mt-1 text-ink">AED 480</dd></div>
          </dl>
        </div>
        <div className="flex flex-col justify-center rounded-lg border border-line p-5">
          {decision === "pending" ? (
            <div className="grid gap-2">
              <DemoButton active onClick={() => setDecision("approved")}>{isAr ? "موافقة ومتابعة" : "Approve and continue"}</DemoButton>
              <DemoButton onClick={() => setDecision("deferred")}>{isAr ? "تأجيل للمراجعة" : "Defer for review"}</DemoButton>
            </div>
          ) : (
            <DemoStatus>
              {decision === "approved"
                ? isAr ? "تمت الموافقة: سينتقل الطلب إلى جدولة المقاول. أُضيف سجل تدقيق محلي." : "Approved: the request would move to vendor scheduling. A local audit entry was added."
                : isAr ? "تم التأجيل: سيبقى الطلب بحاجة إلى مراجعة بشرية، دون إرسال أي إجراء." : "Deferred: the request remains with human review; no action is sent."}
            </DemoStatus>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}
