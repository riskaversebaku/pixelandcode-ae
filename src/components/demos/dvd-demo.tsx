"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const titles = [
  { id: "arrival", title: "Arrival", available: true },
  { id: "heat", title: "Heat", available: true },
  { id: "moon", title: "Moon", available: false },
];

export function DvdDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [library, setLibrary] = useState(titles);
  const [selected, setSelected] = useState<string | null>(null);
  const [made, setMade] = useState(false);

  function reserve(id: string) {
    setLibrary((items) => items.map((item) => item.id === id ? { ...item, available: false } : item));
    setSelected(id);
    setMade(true);
  }

  function returnTitle() {
    if (!selected) return;
    setLibrary((items) => items.map((item) => item.id === selected ? { ...item, available: true } : item));
    setMade(false);
  }

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "مكتبة تأجير" : "Rental library"}
      task={isAr ? "احجز عنواناً متاحاً ثم أعده لمشاهدة التوفر يتغير." : "Reserve an available title, then return it to watch availability update."}
      onReset={() => { setLibrary(titles); setSelected(null); setMade(false); }}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {library.map((item) => (
          <div key={item.id} className="rounded-lg border border-line bg-raised p-4">
            <div className="mb-6 aspect-[3/4] rounded-md bg-[linear-gradient(145deg,#29312b,#101210)] p-4"><span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">DVD / 0{library.indexOf(item) + 1}</span><h4 className="mt-6 text-2xl font-semibold text-ink">{item.title}</h4></div>
            <DemoButton active={item.available} disabled={!item.available} onClick={() => reserve(item.id)}>{item.available ? (isAr ? "احجز" : "Reserve") : (isAr ? "محجوز" : "Reserved")}</DemoButton>
          </div>
        ))}
      </div>
      {made && <div className="mt-4"><DemoButton onClick={returnTitle}>{isAr ? "إرجاع العنوان" : "Return title"}</DemoButton></div>}
      <DemoStatus>{isAr ? "معاينة محلية؛ لا يوجد تأجير حقيقي أو رسوم." : "Local preview; no real rental or charge."}</DemoStatus>
    </DemoFrame>
  );
}
