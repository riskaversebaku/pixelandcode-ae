"use client";

import { useState } from "react";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const teamSizes = [2, 3, 4, 5] as const;
const teamPrices: Record<(typeof teamSizes)[number], number> = {
  2: 1490,
  3: 1690,
  4: 1990,
  5: 2290,
};

const days = [
  {
    id: "2026-12-11",
    weekday: { ar: "الجمعة", en: "Friday" },
    date: { ar: "11 ديسمبر", en: "11 Dec" },
    slots: [
      { time: "11:15", available: true, peak: false },
      { time: "12:45", available: true, peak: false },
      { time: "15:45", available: true, peak: true },
      { time: "20:15", available: true, peak: true },
    ],
  },
  {
    id: "2026-12-12",
    weekday: { ar: "السبت", en: "Saturday" },
    date: { ar: "12 ديسمبر", en: "12 Dec" },
    slots: [
      { time: "09:45", available: false, peak: false },
      { time: "11:15", available: true, peak: true },
      { time: "12:45", available: true, peak: true },
      { time: "20:15", available: true, peak: true },
    ],
  },
  {
    id: "2026-12-13",
    weekday: { ar: "الأحد", en: "Sunday" },
    date: { ar: "13 ديسمبر", en: "13 Dec" },
    slots: [
      { time: "09:45", available: false, peak: false },
      { time: "11:15", available: false, peak: false },
      { time: "12:45", available: true, peak: true },
      { time: "17:15", available: true, peak: true },
    ],
  },
] as const;

export function QuesterlandDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const localeTag = isAr ? "ar-AE" : "en-GB";
  const [teamSize, setTeamSize] = useState<(typeof teamSizes)[number]>(4);
  const [dayId, setDayId] = useState<(typeof days)[number]["id"]>(days[0].id);
  const [slot, setSlot] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const day = days.find((item) => item.id === dayId) ?? days[0];

  const priceFormatter = new Intl.NumberFormat(localeTag, {
    style: "currency",
    currency: "CZK",
    currencyDisplay: "code",
    maximumFractionDigits: 0,
  });
  const dateFormatter = new Intl.DateTimeFormat(localeTag, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Europe/Prague",
  });
  const selectedSlot = day.slots.find((item) => item.time === slot && item.available);
  const teamPrice = selectedSlot ? teamPrices[teamSize] + (selectedSlot.peak ? 400 : 0) : null;

  function reset() {
    setTeamSize(4);
    setDayId(days[0].id);
    setSlot(null);
    setResetKey((value) => value + 1);
  }

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "معاينة حجز Questerland" : "Questerland booking preview"}
      task={
        isAr
          ? "اختر حجم الفريق واليوم والموعد. تستخدم المعاينة أسعاراً وفترات توضيحية ولا تُنشئ حجزاً."
          : "Choose a team size, day and available time. The preview uses sample pricing and never creates a booking."
      }
      onReset={reset}
    >
      <div key={resetKey} className="grid gap-5 lg:grid-cols-[.82fr_1.18fr]">
        <div className="space-y-5">
          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              {isAr ? "حجم الفريق" : "Team size"}
            </legend>
            <RadioGroup
              value={teamSize}
              onValueChange={(value) => {
                setTeamSize(Number(value) as (typeof teamSizes)[number]);
                setSlot(null);
              }}
              aria-label={isAr ? "اختر عدد اللاعبين" : "Choose player count"}
              className="mt-3 grid grid-cols-4 gap-2"
            >
              {teamSizes.map((size) => (
                <label key={size} className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border border-line text-sm font-semibold text-ink has-[[data-checked]]:border-accent has-[[data-checked]]:bg-accent has-[[data-checked]]:text-accent-ink">
                  <Radio.Root value={size} className="grid size-4 place-items-center rounded-full border border-current bg-transparent data-[checked]:bg-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                    <Radio.Indicator className="size-1.5 rounded-full bg-current data-[unchecked]:hidden" />
                  </Radio.Root>
                  <span>{new Intl.NumberFormat(localeTag).format(size)}</span>
                </label>
              ))}
            </RadioGroup>
            <p className="mt-2 text-xs text-muted">{isAr ? "الأسعار المحلية لكل فريق، وليست لكل شخص." : "Sample prices are per team, not per person."}</p>
          </fieldset>

          <fieldset>
            <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              {isAr ? "اختر اليوم" : "Choose a day"}
            </legend>
            <RadioGroup
              value={dayId}
              onValueChange={(value) => {
                setDayId(value as (typeof days)[number]["id"]);
                setSlot(null);
              }}
              aria-label={isAr ? "اختر يوم الحجز" : "Choose booking day"}
              className="mt-3 grid gap-2"
            >
              {days.map((item) => (
                <label key={item.id} className="flex min-h-14 cursor-pointer items-center justify-between gap-4 rounded-lg border border-line px-3 text-sm text-ink has-[[data-checked]]:border-accent has-[[data-checked]]:bg-accent/10">
                  <span className="flex items-center gap-3">
                    <Radio.Root value={item.id} className="grid size-5 place-items-center rounded-full border border-line-strong bg-canvas data-[checked]:border-accent data-[checked]:bg-accent data-[checked]:text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                      <Radio.Indicator className="size-2 rounded-full bg-current data-[unchecked]:hidden" />
                    </Radio.Root>
                    <span>{item.weekday[locale]}</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">{item.date[locale]}</span>
                </label>
              ))}
            </RadioGroup>
          </fieldset>
        </div>

        <div className="rounded-lg border border-line bg-raised p-4 sm:p-5">
          <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                {isAr ? "المواعيد المتاحة" : "Available times"}
              </span>
              <p className="mt-1 text-sm text-ink">{day.weekday[locale]} · {day.date[locale]}</p>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">Europe/Prague</span>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {day.slots.map((item) => {
              const price = teamPrices[teamSize] + (item.peak ? 400 : 0);
              return (
                <DemoButton
                  key={item.time}
                  active={slot === item.time}
                  disabled={!item.available}
                  onClick={() => setSlot(item.time)}
                  aria-label={`${item.time} · ${priceFormatter.format(price)}${item.available ? "" : ` · ${isAr ? "محجوز" : "booked"}`}`}
                  className="flex min-h-16 items-center justify-between gap-3 text-start disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <span className="font-mono text-base">{item.time}</span>
                  <span className="text-xs">{item.available ? priceFormatter.format(price) : (isAr ? "محجوز" : "Booked")}</span>
                </DemoButton>
              );
            })}
          </div>
          <DemoStatus>
            {selectedSlot && teamPrice
              ? isAr
                ? `${dateFormatter.format(new Date(`${day.id}T12:00:00Z`))} · ${selectedSlot.time} بتوقيت براغ · فريق من ${new Intl.NumberFormat(localeTag).format(teamSize)} · ${priceFormatter.format(teamPrice)} — معاينة فقط؛ لم يُجرَ أي حجز فعلي.`
                : `${dateFormatter.format(new Date(`${day.id}T12:00:00Z`))} · ${selectedSlot.time} Prague time · team of ${teamSize} · ${priceFormatter.format(teamPrice)} — preview only; no booking was made.`
              : isAr
                ? "اختر موعداً متاحاً لعرض سعر الفريق بتوقيت براغ."
                : "Choose an available time to see the team price in Prague-local time."}
          </DemoStatus>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            {isAr ? "بيانات المعاينة وليست توفراً مباشراً" : "Sample availability · not live inventory"}
          </p>
        </div>
      </div>
    </DemoFrame>
  );
}
