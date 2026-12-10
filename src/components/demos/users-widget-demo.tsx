"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const ranges = { week: 1902, month: 7840, quarter: 24118 };

export function UsersWidgetDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [range, setRange] = useState<keyof typeof ranges>("month");

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "إحصاءات المستخدمين" : "User statistics"}
      task={isAr ? "بدّل نطاق التقرير لمشاهدة الرقم والملخص المحدث." : "Switch the reporting range to see the figure and summary update."}
      onReset={() => setRange("month")}
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(ranges) as Array<keyof typeof ranges>).map((key) => <DemoButton key={key} active={range === key} onClick={() => setRange(key)}>{isAr ? { week: "هذا الأسبوع", month: "هذا الشهر", quarter: "هذا الربع" }[key] : key}</DemoButton>)}
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-[1fr_1.4fr]">
        <div className="rounded-lg border border-line bg-raised p-5"><span className="text-[10px] uppercase tracking-[0.12em] text-muted">{isAr ? "مستخدمون نشطون" : "ACTIVE USERS"}</span><strong className="mt-2 block text-4xl text-ink">{new Intl.NumberFormat(isAr ? "ar-AE" : "en-GB").format(ranges[range])}</strong></div>
        <div className="flex h-36 items-end gap-2 rounded-lg border border-line p-4">
          {[38, 62, 47, 81, 68, 92, 75, 88, 70, 96].map((height, index) => <span key={index} className="flex-1 rounded-sm bg-gradient-to-t from-accent/50 to-accent" style={{ height: `${height}%` }} />)}
        </div>
      </div>
      <DemoStatus>{isAr ? "البيانات تجريبية وتتغير محلياً فقط." : "Sample data changes locally only."}</DemoStatus>
    </DemoFrame>
  );
}
