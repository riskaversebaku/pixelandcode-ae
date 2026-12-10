"use client";

import { useState } from "react";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

const rooms = ["Neon Vault", "Signal Room", "The Archive"];
const slots = ["10:00", "12:30", "15:00", "17:30"];

export function QuesterlandDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [room, setRoom] = useState("Signal Room");
  const [date, setDate] = useState("2026-12-12");
  const [slot, setSlot] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);

  function reset() {
    setRoom("Signal Room");
    setDate("2026-12-12");
    setSlot(null);
    setResetKey((value) => value + 1);
  }

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "تجربة حجز Questerland" : "Questerland booking preview"}
      task={isAr ? "اختر الغرفة والتاريخ والموعد. هذه معاينة محلية ولا تُنشئ حجزاً." : "Choose a room, date and time. This local preview never creates a real booking."}
      onReset={reset}
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
        <div className="rounded-lg border border-line p-4">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            {isAr ? "الغرفة" : "Room"}
          </span>
          <RadioGroup
            key={`room-${resetKey}`}
            value={room}
            onValueChange={(value) => { setRoom(String(value)); setSlot(null); }}
            aria-label={isAr ? "اختر الغرفة" : "Choose a room"}
            className="mt-3 grid gap-2"
          >
            {rooms.map((item) => (
              <label key={item} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-line px-3 text-sm text-ink has-[[data-checked]]:border-accent">
                <Radio.Root value={item} className="grid size-5 place-items-center rounded-full border border-line-strong bg-canvas data-[checked]:border-accent data-[checked]:bg-accent data-[checked]:text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  <Radio.Indicator className="size-2 rounded-full bg-current data-[unchecked]:hidden" />
                </Radio.Root>
                <span>{item}</span>
              </label>
            ))}
          </RadioGroup>
          <label className="mt-4 block text-xs font-semibold uppercase tracking-[0.12em] text-muted" htmlFor="booking-date">
            {isAr ? "التاريخ (بتوقيت براغ)" : "Date (Prague time)"}
          </label>
          <input
            id="booking-date"
            type="date"
            dir="ltr"
            value={date}
            onChange={(event) => { setDate(event.target.value); setSlot(null); }}
            className="mt-2 min-h-11 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          />
        </div>
        <div className="rounded-lg border border-line p-4">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            {isAr ? "المواعيد المتاحة" : "Available slots"}
          </span>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {slots.map((time) => (
              <DemoButton key={time} active={slot === time} onClick={() => setSlot(time)}>
                <bdi>{time}</bdi>
              </DemoButton>
            ))}
          </div>
          <DemoStatus>
            {slot
              ? isAr
                ? `${room} · ${new Intl.DateTimeFormat("ar-AE", { dateStyle: "medium", timeZone: "Europe/Prague" }).format(new Date(`${date}T12:00:00Z`))} · ${slot} بتوقيت براغ — معاينة فقط؛ لم يُجرَ أي حجز فعلي.`
                : `${room} · ${new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "Europe/Prague" }).format(new Date(`${date}T12:00:00Z`))} · ${slot} Prague time — preview only; no booking was made.`
              : isAr ? "لم يتم اختيار موعد بعد." : "No time selected yet."}
          </DemoStatus>
        </div>
      </div>
    </DemoFrame>
  );
}
