"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const charms = [
  { id: "star", label: "Starlight", color: "#d8d8ca" },
  { id: "heart", label: "Heart", color: "#e5a5b5" },
  { id: "sun", label: "Solar", color: "#e5bd54" },
  { id: "wave", label: "Ocean", color: "#66bfd6" },
];

export function PandoraDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [selected, setSelected] = useState<string[]>(["heart", "sun"]);
  const [resetKey, setResetKey] = useState(0);

  function toggle(id: string) {
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function reset() {
    setSelected(["heart", "sun"]);
    setResetKey((value) => value + 1);
  }

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "منشئ أسلوب Pandora" : "Pandora styling preview"}
      task={isAr ? "أضف أو أزل تعليقات من العينة وشاهد التكوين يتغير." : "Add or remove sample charms and watch the composition change."}
      onReset={reset}
    >
      <div className="grid gap-5 sm:grid-cols-[1fr_1.1fr]">
        <div className="min-h-48 rounded-lg border border-line bg-[radial-gradient(circle_at_50%_40%,#2a2524,#101210)] p-5">
          <div className="mx-auto flex size-36 items-center justify-center rounded-full border-[12px] border-[#d9d5c9]">
            <div key={resetKey} className="flex flex-wrap justify-center gap-2 p-5">
              {selected.map((id) => {
                const charm = charms.find((item) => item.id === id)!;
                return <span key={id} className="grid size-9 place-items-center rounded-full text-sm font-bold text-[#26231f]" style={{ background: charm.color }}>{charm.label.slice(0, 1)}</span>;
              })}
            </div>
          </div>
        </div>
        <div>
          <div className="grid gap-2 sm:grid-cols-2">
            {charms.map((charm) => (
              <DemoButton key={charm.id} active={selected.includes(charm.id)} onClick={() => toggle(charm.id)}>
                {selected.includes(charm.id) ? "− " : "+ "}{charm.label}
              </DemoButton>
            ))}
          </div>
          <DemoStatus>
            {isAr ? `${selected.length} قطع مختارة — معاينة فقط؛ لا تتم إضافة أي منتج إلى السلة.` : `${selected.length} charms selected — preview only; nothing is added to a cart.`}
          </DemoStatus>
        </div>
      </div>
    </DemoFrame>
  );
}
