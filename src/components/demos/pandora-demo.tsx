"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const charms = [
  { id: "star", label: { ar: "نجمة", en: "Starlight" }, glyph: "✦", color: "#d8d8ca", ink: "#292720" },
  { id: "heart", label: { ar: "قلب", en: "Heart" }, glyph: "♥", color: "#e5a5b5", ink: "#512b33" },
  { id: "sun", label: { ar: "شمس", en: "Solar" }, glyph: "☀", color: "#e5bd54", ink: "#4b3710" },
  { id: "wave", label: { ar: "موجة", en: "Ocean" }, glyph: "≈", color: "#66bfd6", ink: "#153a43" },
] as const;

const charmPositions = [
  { left: "14%", top: "54%" },
  { left: "36%", top: "36%" },
  { left: "58%", top: "58%" },
  { left: "78%", top: "39%" },
] as const;

export function PandoraDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const localeTag = isAr ? "ar-AE" : "en-GB";
  const [selected, setSelected] = useState<string[]>(["heart", "sun"]);
  const [resetKey, setResetKey] = useState(0);

  function toggle(id: string) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  function reset() {
    setSelected(["heart", "sun"]);
    setResetKey((value) => value + 1);
  }

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "منشئ أسلوب Pandora" : "Pandora styling preview"}
      task={isAr ? "أضف أو أزل تعليقات من العينة وشاهد السوار والدرج يتغيران معاً." : "Add or remove sample charms and watch the bracelet and tray change together."}
      onReset={reset}
    >
      <div key={resetKey} className="grid gap-5 lg:grid-cols-[1.12fr_.88fr]">
        <div className="overflow-hidden rounded-xl border border-[#c7c1b8] bg-[#e9e6e0] text-[#26231f] shadow-[0_20px_60px_rgba(0,0,0,.18)]">
          <div className="flex items-center justify-between border-b border-black/10 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-black/55">
            <span>MAKE IT YOURS</span>
            <span>{isAr ? "عرض تجريبي" : "Styling preview"}</span>
          </div>
          <div className="relative h-56 overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#fcfbf8,#d8d4cd)] sm:h-72">
            <div className="absolute left-[6%] right-[6%] top-[14%] h-[66%] -rotate-3 rounded-[50%] border-[10px] border-[#b8b1a7] shadow-[0_14px_22px_rgba(30,25,20,.18),inset_0_2px_3px_rgba(255,255,255,.8)]" aria-hidden="true">
              <span className="absolute left-1/2 top-[-21px] grid size-12 -translate-x-1/2 place-items-center rounded-full border-[6px] border-[#b8b1a7] bg-[#d7d2ca] text-[8px] font-semibold uppercase text-[#575249]">P</span>
            </div>
            {selected.map((id, index) => {
              const charm = charms.find((item) => item.id === id)!;
              const position = charmPositions[index];
              return (
                <span
                  key={id}
                  className="absolute grid size-12 -translate-x-1/2 place-items-center rounded-full border-4 border-[#b8b1a7] text-lg font-bold shadow-[0_7px_14px_rgba(30,25,20,.24),inset_0_2px_4px_rgba(255,255,255,.55)] transition-[left,top] duration-200 sm:size-14"
                  style={{ left: position.left, top: position.top, background: charm.color, color: charm.ink }}
                  aria-hidden="true"
                >
                  {charm.glyph}
                </span>
              );
            })}
          </div>
          <div className="border-t border-black/10 p-4">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-black/55">
              <span>{isAr ? "القطع المختارة" : "Your selected pieces"}</span>
              <span>{isAr ? `${new Intl.NumberFormat(localeTag).format(selected.length)} من 4` : `${selected.length} of 4`}</span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {charms.map((charm) => {
                const isSelected = selected.includes(charm.id);
                return (
                  <div key={charm.id} className={`grid min-h-16 place-items-center rounded-full border text-center text-[9px] font-semibold ${isSelected ? "border-[#888075] bg-white" : "border-black/10 bg-black/[.025] text-black/30"}`}>
                    {isSelected ? (
                      <span className="flex flex-col items-center gap-1">
                        <span className="grid size-7 place-items-center rounded-full text-sm" style={{ background: charm.color, color: charm.ink }}>{charm.glyph}</span>
                        <span>{charm.label[locale]}</span>
                      </span>
                    ) : (
                      <span aria-label={isAr ? "فتحة فارغة" : "Empty slot"}>+</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{isAr ? "اختر التعليقات" : "Choose charms"}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {charms.map((charm) => {
              const isSelected = selected.includes(charm.id);
              return (
                <DemoButton
                  key={charm.id}
                  active={isSelected}
                  aria-pressed={isSelected}
                  onClick={() => toggle(charm.id)}
                  className="flex min-h-14 items-center justify-between px-4 text-start"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid size-8 place-items-center rounded-full text-sm font-bold" style={{ background: charm.color, color: charm.ink }}>{charm.glyph}</span>
                    <span>{charm.label[locale]}</span>
                  </span>
                  <span aria-hidden="true">{isSelected ? "−" : "+"}</span>
                </DemoButton>
              );
            })}
          </div>
          <DemoStatus>
            {isAr
              ? `عدد القطع المختارة: ${new Intl.NumberFormat(localeTag).format(selected.length)} — معاينة فقط؛ لا تتم إضافة أي منتج إلى السلة.`
              : `${new Intl.NumberFormat(localeTag).format(selected.length)} ${selected.length === 1 ? "charm" : "charms"} selected — preview only; nothing is added to a cart.`}
          </DemoStatus>
        </div>
      </div>
    </DemoFrame>
  );
}
