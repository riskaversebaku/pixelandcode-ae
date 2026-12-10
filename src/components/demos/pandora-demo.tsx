"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const charms = [
  { id: "pendant", label: { ar: "تعليقة فضية", en: "Silver pendant" }, price: 49 },
  { id: "pave", label: { ar: "خرزة مرصّعة", en: "Pavé bead" }, price: 59 },
  { id: "heart", label: { ar: "قلب مفتوح", en: "Open heart" }, price: 45 },
  { id: "script", label: { ar: "نقش فضي", en: "Silver script" }, price: 39 },
] as const;

const charmPositions = [
  { left: "28%", top: "70%" },
  { left: "43%", top: "77%" },
  { left: "59%", top: "77%" },
  { left: "74%", top: "68%" },
] as const;

export function PandoraDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const localeTag = isAr ? "ar-AE" : "en-GB";
  const [selected, setSelected] = useState<string[]>(["heart", "pave"]);
  const [viewMode, setViewMode] = useState<"2d" | "3d">("3d");
  const [query, setQuery] = useState("");
  const [addedToBag, setAddedToBag] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const filteredCharms = charms.filter((charm) => charm.label[locale].toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  const total = 99 + selected.reduce((sum, id) => sum + (charms.find((charm) => charm.id === id)?.price ?? 0), 0);
  const money = new Intl.NumberFormat(localeTag, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  function toggle(id: string) {
    setAddedToBag(false);
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  function move(id: string, direction: -1 | 1) {
    setSelected((current) => {
      const index = current.indexOf(id);
      const nextIndex = index + direction;
      if (index < 0 || nextIndex < 0 || nextIndex >= current.length) return current;
      const next = [...current];
      [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
      return next;
    });
    setAddedToBag(false);
  }

  function reset() {
    setSelected(["heart", "pave"]);
    setViewMode("3d");
    setQuery("");
    setAddedToBag(false);
    setResetKey((value) => value + 1);
  }

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "معاينة Pandora Styling Studio" : "Pandora Styling Studio preview"}
      task={isAr ? "ابحث عن التعليقات، وغيّر العرض، ورتب التكوين، ثم عاين إضافة التصميم كاملاً إلى السلة." : "Find charms, switch visualization, reorder the composition and preview adding the whole design to bag."}
      onReset={reset}
    >
      <div key={resetKey} className="grid gap-5 lg:grid-cols-[1.12fr_.88fr]">
        <div className="overflow-hidden rounded-xl border border-[#c7c1b8] bg-[#e9e6e0] text-[#26231f] shadow-[0_20px_60px_rgba(0,0,0,.18)]">
          <div className="flex items-center justify-between gap-3 border-b border-black/10 px-4 py-3">
            <span className="text-[9px] uppercase tracking-[0.14em] text-black/55">{isAr ? "صمّم سوارك" : "Make it yours"}</span>
            <div className="flex rounded-full border border-black/10 bg-white/70 p-0.5 text-[9px] font-semibold">
              {(["2d", "3d"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`min-h-7 rounded-full px-3 uppercase transition ${viewMode === mode ? "bg-black text-white" : "text-black/50"}`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
          <div className="relative h-56 overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#fcfbf8,#d8d4cd)] sm:h-72">
            <div
              className={`absolute left-[6%] right-[6%] top-[14%] h-[66%] rounded-[50%] border-[5px] border-double border-[#847d75] shadow-[0_10px_16px_rgba(30,25,20,.12),inset_0_1px_2px_white] transition-transform duration-500 motion-reduce:transition-none ${viewMode === "3d" ? "rotate-[-5deg] scale-y-[.78] shadow-[0_30px_24px_rgba(30,25,20,.2)]" : ""}`}
              aria-hidden="true"
            >
              <span className="absolute left-1/2 top-[-6px] h-2.5 w-6 -translate-x-1/2 rounded-sm bg-gradient-to-b from-stone-600 via-stone-200 to-stone-500" />
            </div>
            {selected.map((id, index) => {
              const charm = charms.find((item) => item.id === id)!;
              const position = charmPositions[index];
              return (
                <img
                  key={id}
                  src={`/projects/charm-${charm.id}.webp`}
                  alt=""
                  className={`absolute size-12 -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-multiply transition-[left,top,transform] motion-reduce:transition-none sm:size-14 ${viewMode === "3d" ? "drop-shadow-[0_12px_7px_rgba(0,0,0,.3)]" : ""}`}
                  style={position}
                />
              );
            })}
          </div>
          <div className="border-t border-black/10 p-4">
            <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.12em] text-black/55">
              <span>{isAr ? "القطع المختارة" : "Your selected pieces"}</span>
              <span>{isAr ? `${new Intl.NumberFormat(localeTag).format(selected.length)} من 4` : `${selected.length} of 4`}</span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {Array.from({ length: 4 }, (_, index) => {
                const id = selected[index];
                const charm = charms.find((item) => item.id === id);
                return (
                  <div key={id ?? `empty-${index}`} className={`grid min-h-20 place-items-center rounded-xl border text-center text-[9px] font-semibold ${charm ? "border-[#888075] bg-white" : "border-black/10 bg-black/[.025] text-black/30"}`}>
                    {charm ? (
                      <span className="flex flex-col items-center gap-1">
                        <img src={`/projects/charm-${charm.id}.webp`} alt="" className="size-7 rounded-full" />
                        <span>{charm.label[locale]}</span>
                        <span className="flex gap-1">
                          <button type="button" disabled={index === 0} onClick={() => move(charm.id, -1)} className="px-1 text-black/50 disabled:opacity-20" aria-label={isAr ? "تحريك إلى اليمين" : "Move left"}>←</button>
                          <button type="button" disabled={index === selected.length - 1} onClick={() => move(charm.id, 1)} className="px-1 text-black/50 disabled:opacity-20" aria-label={isAr ? "تحريك إلى اليسار" : "Move right"}>→</button>
                        </span>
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
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={isAr ? "البحث في التعليقات" : "Search charms"}
            aria-label={isAr ? "البحث في التعليقات" : "Search charms"}
            className="mt-3 min-h-11 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-ink outline-none placeholder:text-muted focus:border-accent"
          />
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {filteredCharms.map((charm) => {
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
                    <img src={`/projects/charm-${charm.id}.webp`} alt="" className="size-9 rounded-sm" />
                    <span>
                      <span className="block">{charm.label[locale]}</span>
                      <span className="mt-0.5 block text-[10px] text-muted">{money.format(charm.price)}</span>
                    </span>
                  </span>
                  <span aria-hidden="true">{isSelected ? "−" : "+"}</span>
                </DemoButton>
              );
            })}
          </div>
          <div className="mt-4 rounded-lg border border-line bg-raised p-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-muted">{isAr ? "إجمالي التصميم" : "Composition total"}</span>
              <strong className="text-lg text-ink">{money.format(total)}</strong>
            </div>
            <p className="mt-2 text-[10px] leading-5 text-accent">{isAr ? "يشمل السعر عرضاً تجريبياً مطبقاً على التكوين." : "Includes a sample promotion applied to this composition."}</p>
            <button
              type="button"
              onClick={() => setAddedToBag(true)}
              className="mt-4 min-h-11 w-full rounded-full bg-white px-5 text-xs font-semibold text-black transition hover:bg-accent hover:text-accent-ink"
            >
              {isAr ? "معاينة إضافة التصميم إلى السلة" : "Preview add design to bag"}
            </button>
          </div>
          <DemoStatus>
            {addedToBag
              ? isAr
                ? "تمت معاينة إضافة التصميم كاملاً. لم يُرسل أي منتج إلى سلة حقيقية."
                : "Whole-design add to bag previewed. No products were sent to a real basket."
              : isAr
              ? `عدد القطع المختارة: ${new Intl.NumberFormat(localeTag).format(selected.length)} — معاينة فقط؛ لا تتم إضافة أي منتج إلى السلة.`
              : `${new Intl.NumberFormat(localeTag).format(selected.length)} ${selected.length === 1 ? "charm" : "charms"} selected — preview only; nothing is added to a cart.`}
          </DemoStatus>
        </div>
      </div>
    </DemoFrame>
  );
}
