"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const properties = {
  marina: { name: "Marina Heights", occupancy: 96, maintenance: 8, cashFlow: 42000 },
  creek: { name: "Creek Residences", occupancy: 88, maintenance: 14, cashFlow: 31500 },
  palm: { name: "Palm Villas", occupancy: 92, maintenance: 5, cashFlow: 37750 },
};

export function PropertyPortfolioDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [property, setProperty] = useState<keyof typeof properties>("marina");
  const data = properties[property];

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "المحفظة العقارية" : "Real estate portfolio"}
      task={isAr ? "اختر عقاراً لمشاهدة الإشغال والصيانة والتدفق النقدي." : "Choose a property to inspect occupancy, maintenance and cash flow."}
      onReset={() => setProperty("marina")}
    >
      <div className="flex flex-wrap gap-2">
        {(Object.keys(properties) as Array<keyof typeof properties>).map((key) => <DemoButton key={key} active={property === key} onClick={() => setProperty(key)}>{properties[key].name}</DemoButton>)}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-line bg-raised p-4"><span className="text-[10px] uppercase tracking-[0.1em] text-muted">{isAr ? "الإشغال" : "Occupancy"}</span><strong className="mt-2 block text-2xl text-ink">{data.occupancy}%</strong></div>
        <div className="rounded-lg border border-line bg-raised p-4"><span className="text-[10px] uppercase tracking-[0.1em] text-muted">{isAr ? "مهام الصيانة" : "Maintenance"}</span><strong className="mt-2 block text-2xl text-ink">{data.maintenance}</strong></div>
        <div className="rounded-lg border border-line bg-raised p-4"><span className="text-[10px] uppercase tracking-[0.1em] text-muted">{isAr ? "التدفق الشهري" : "Monthly cash flow"}</span><strong className="mt-2 block text-2xl text-ink">AED {data.cashFlow.toLocaleString("en-GB")}</strong></div>
      </div>
      <DemoStatus>{isAr ? "بيانات مالية وعقارية خيالية للعرض فقط." : "Fictional property and financial data for demonstration only."}</DemoStatus>
    </DemoFrame>
  );
}
