"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const vehicles = [
  { name: "E-3008", range: 325, price: 44990, seats: 5, drive: "FWD" },
  { name: "E-5008", range: 315, price: 52990, seats: 7, drive: "FWD" },
];

export function VehicleCompareDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [selected, setSelected] = useState(1);
  const [resetKey, setResetKey] = useState(0);
  const vehicle = vehicles[selected];

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "مقارنة طرازين" : "Compare two vehicle configurations"}
      task={isAr ? "بدّل الطراز لمقارنة المدى والسعر وعدد المقاعد." : "Switch the model to compare range, price and seating."}
      onReset={() => { setSelected(1); setResetKey((value) => value + 1); }}
    >
      <div key={resetKey} className="grid gap-5 md:grid-cols-2">
        <div className="rounded-lg border border-line bg-raised p-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Peugeot E-3008</span>
          <h4 className="mt-4 text-2xl font-semibold text-ink">E-3008</h4>
          <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-canvas p-3"><dt className="text-[10px] text-muted">{isAr ? "المدى" : "RANGE"}</dt><dd className="mt-1 font-semibold text-ink">325 km</dd></div>
            <div className="rounded-lg bg-canvas p-3"><dt className="text-[10px] text-muted">{isAr ? "السعر" : "PRICE"}</dt><dd className="mt-1 font-semibold text-ink">€44,990</dd></div>
            <div className="rounded-lg bg-canvas p-3"><dt className="text-[10px] text-muted">{isAr ? "المقاعد" : "SEATS"}</dt><dd className="mt-1 font-semibold text-ink">5</dd></div>
          </dl>
        </div>
        <div className="rounded-lg border border-accent/70 bg-accent/5 p-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">Peugeot E-5008</span>
          <h4 className="mt-4 text-2xl font-semibold text-ink">{vehicle.name}</h4>
          <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-canvas p-3"><dt className="text-[10px] text-muted">{isAr ? "المدى" : "RANGE"}</dt><dd className="mt-1 font-semibold text-ink">{vehicle.range} km</dd></div>
            <div className="rounded-lg bg-canvas p-3"><dt className="text-[10px] text-muted">{isAr ? "السعر" : "PRICE"}</dt><dd className="mt-1 font-semibold text-ink">€{vehicle.price.toLocaleString(isAr ? "ar-AE" : "en-GB")}</dd></div>
            <div className="rounded-lg bg-canvas p-3"><dt className="text-[10px] text-muted">{isAr ? "المقاعد" : "SEATS"}</dt><dd className="mt-1 font-semibold text-ink">{vehicle.seats}</dd></div>
          </dl>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {vehicles.map((item, index) => <DemoButton key={item.name} active={selected === index} onClick={() => setSelected(index)}>{item.name}</DemoButton>)}
      </div>
      <DemoStatus>{isAr ? "أسعار وتجهيزات تجريبية فقط، وليست عرضاً تجارياً." : "Sample prices and specifications only; this is not a commercial offer."}</DemoStatus>
    </DemoFrame>
  );
}
