"use client";

import { useState, type FormEvent } from "react";
import { DemoFrame, DemoStatus } from "./demo-ui";
import { QuesterlandLiveMfe } from "./questerland-live-mfe";
import type { Locale } from "@/lib/i18n";

const teamSizes = [2, 3, 4, 5] as const;
const times = ["11:15", "12:45", "15:45", "20:15"] as const;
type TeamSize = (typeof teamSizes)[number];
type Tariff = "low" | "medium" | "high" | "booked";

const tariffStyles: Record<Tariff, string> = {
  low: "bg-[#3eafdb] text-white",
  medium: "bg-[#8ec051] text-white",
  high: "bg-[#533bff] text-white",
  booked: "cursor-not-allowed bg-[#24262a] text-[#596170]",
};

const teamPrices: Record<TeamSize, number> = {
  2: 1490,
  3: 1690,
  4: 1990,
  5: 2290,
};

const days: Array<{
  id: string;
  label: { ar: string; en: string };
  weekend?: boolean;
  tariffs: Record<(typeof times)[number], Tariff>;
}> = [
  {
    id: "2026-12-11",
    label: { ar: "الجمعة 11 ديسمبر", en: "Friday 11 December" },
    tariffs: { "11:15": "low", "12:45": "low", "15:45": "medium", "20:15": "high" },
  },
  {
    id: "2026-12-12",
    label: { ar: "السبت 12 ديسمبر", en: "Saturday 12 December" },
    weekend: true,
    tariffs: { "11:15": "booked", "12:45": "medium", "15:45": "high", "20:15": "high" },
  },
  {
    id: "2026-12-13",
    label: { ar: "الأحد 13 ديسمبر", en: "Sunday 13 December" },
    weekend: true,
    tariffs: { "11:15": "booked", "12:45": "booked", "15:45": "medium", "20:15": "high" },
  },
  {
    id: "2026-12-14",
    label: { ar: "الاثنين 14 ديسمبر", en: "Monday 14 December" },
    tariffs: { "11:15": "low", "12:45": "low", "15:45": "medium", "20:15": "booked" },
  },
  {
    id: "2026-12-15",
    label: { ar: "الثلاثاء 15 ديسمبر", en: "Tuesday 15 December" },
    tariffs: { "11:15": "low", "12:45": "medium", "15:45": "medium", "20:15": "high" },
  },
];

const laterDays: typeof days = [
  {
    id: "2026-12-25",
    label: { ar: "الجمعة 25 ديسمبر", en: "Friday 25 December" },
    tariffs: { "11:15": "booked", "12:45": "low", "15:45": "medium", "20:15": "high" },
  },
  {
    id: "2026-12-26",
    label: { ar: "السبت 26 ديسمبر", en: "Saturday 26 December" },
    weekend: true,
    tariffs: { "11:15": "low", "12:45": "medium", "15:45": "high", "20:15": "high" },
  },
  {
    id: "2026-12-27",
    label: { ar: "الأحد 27 ديسمبر", en: "Sunday 27 December" },
    weekend: true,
    tariffs: { "11:15": "booked", "12:45": "medium", "15:45": "medium", "20:15": "high" },
  },
  {
    id: "2026-12-28",
    label: { ar: "الاثنين 28 ديسمبر", en: "Monday 28 December" },
    tariffs: { "11:15": "low", "12:45": "low", "15:45": "medium", "20:15": "booked" },
  },
  {
    id: "2026-12-29",
    label: { ar: "الثلاثاء 29 ديسمبر", en: "Tuesday 29 December" },
    tariffs: { "11:15": "low", "12:45": "medium", "15:45": "high", "20:15": "high" },
  },
];

function tariffPrice(teamSize: TeamSize, tariff: Tariff) {
  if (tariff === "booked") return null;
  return teamPrices[teamSize] + (tariff === "medium" ? 300 : tariff === "high" ? 500 : 0);
}

function QuesterlandSafePreview({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [teamSize, setTeamSize] = useState<TeamSize>(4);
  const [laterPeriod, setLaterPeriod] = useState(false);
  const [selection, setSelection] = useState<{ dayId: string; time: string; tariff: Tariff } | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const displayedDays = laterPeriod ? laterDays : days;
  const selectedDay = selection ? [...days, ...laterDays].find((day) => day.id === selection.dayId) : null;
  const selectedPrice = selection ? tariffPrice(teamSize, selection.tariff) : null;

  const price = (value: number) =>
    new Intl.NumberFormat(isAr ? "ar-AE" : "en-GB", {
      style: "currency",
      currency: "CZK",
      currencyDisplay: "code",
      maximumFractionDigits: 0,
    }).format(value);

  function selectSlot(dayId: string, time: string, tariff: Tariff) {
    if (tariff === "booked") return;
    setSelection({ dayId, time, tariff });
    setSubmitted(false);
  }

  function reset() {
    setTeamSize(4);
    setLaterPeriod(false);
    setSelection(null);
    setSubmitted(false);
  }

  function submitPreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (selection) setSubmitted(true);
  }

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "حجز مدرسة السحر" : "School of Magic reservation"}
      task={
        isAr
          ? "نسخة آمنة مستوحاة مباشرة من واجهة Questerland الفعلية. جميع المواعيد والأسعار تجريبية ولا تُرسل البيانات إلى نظام الحجز."
          : "A safe recreation of the real Questerland interface. All slots and prices are sample data and nothing is sent to the booking system."
      }
      onReset={reset}
    >
      <div className="overflow-hidden rounded-xl border border-[#30353d] bg-[#111316] text-white">
        <div className="flex flex-col gap-5 border-b border-[#30353d] bg-[#17191d] p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6">
          <div>
            <p className="text-[9px] uppercase tracking-[.16em] text-[#8993a3]">Questerland · Praha</p>
            <h4 className="mt-2 text-xl font-semibold">{isAr ? "مدرسة السحر" : "School of Magic"}</h4>
            <p className="mt-1 text-xs text-[#9da6b5]">{isAr ? "مدة اللعبة 60 دقيقة · 2–5 لاعبين" : "60-minute game · 2–5 players"}</p>
          </div>
          <label className="w-full sm:max-w-[300px]">
            <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[.12em] text-[#b7c1d3]">
              {isAr ? "عدد اللاعبين" : "Number of players"}
            </span>
            <select
              value={teamSize}
              onChange={(event) => {
                setTeamSize(Number(event.target.value) as TeamSize);
                setSelection(null);
                setSubmitted(false);
              }}
              className="min-h-12 w-full rounded border border-white bg-white px-4 text-sm font-medium text-[#181b20] outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30"
            >
              {teamSizes.map((size) => (
                <option key={size} value={size}>{isAr ? `${size} لاعبين` : `${size} players`}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="p-4 sm:p-6">
          <div className="hidden overflow-x-auto lg:block">
            <div className="mx-auto min-w-[690px] max-w-[820px]">
              <div className="grid grid-cols-[200px_repeat(4,1fr)] gap-1.5">
                <div />
                {times.map((time) => (
                  <div key={time} className="py-2 text-center text-sm text-white">{time}</div>
                ))}
                {displayedDays.map((day) => (
                  <div key={day.id} className="contents">
                    <div className={`flex min-h-11 items-center justify-center px-3 text-center text-xs text-[#b7c1d3] ${day.weekend ? "bg-[#353c4b]" : "bg-[#202327]"}`}>
                      {day.label[locale]}
                    </div>
                    {times.map((time) => {
                      const tariff = day.tariffs[time];
                      const value = tariffPrice(teamSize, tariff);
                      const active = selection?.dayId === day.id && selection.time === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          disabled={tariff === "booked"}
                          onClick={() => selectSlot(day.id, time, tariff)}
                          className={`min-h-11 rounded px-2 text-xs font-semibold transition ${active ? "!bg-red-600 ring-2 ring-white" : tariffStyles[tariff]} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                        >
                          {value ? price(value) : "—"}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-3 lg:hidden">
            {displayedDays.map((day) => (
              <section key={day.id}>
                <div className={`px-3 py-2.5 text-center text-xs text-[#b7c1d3] ${day.weekend ? "bg-[#353c4b]" : "bg-[#202327]"}`}>
                  {day.label[locale]}
                </div>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {times.map((time) => {
                    const tariff = day.tariffs[time];
                    const value = tariffPrice(teamSize, tariff);
                    const active = selection?.dayId === day.id && selection.time === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        disabled={tariff === "booked"}
                        onClick={() => selectSlot(day.id, time, tariff)}
                        className={`min-h-14 rounded px-2 py-2 text-xs font-semibold transition ${active ? "!bg-red-600 ring-2 ring-white" : tariffStyles[tariff]} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                      >
                        <span className="block">{time}</span>
                        <span className="mt-1 block text-[9px] opacity-80">{value ? price(value) : isAr ? "محجوز" : "Booked"}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[9px] uppercase tracking-[.08em] text-[#9da6b5]">
            {[
              ["bg-[#3eafdb]", isAr ? "سعر منخفض" : "Low tariff"],
              ["bg-[#8ec051]", isAr ? "سعر متوسط" : "Medium tariff"],
              ["bg-[#533bff]", isAr ? "سعر مرتفع" : "High tariff"],
              ["bg-[#24262a]", isAr ? "محجوز" : "Booked"],
            ].map(([color, label]) => (
              <span key={label} className="flex items-center gap-1.5"><i className={`size-2 rounded-sm ${color}`} />{label}</span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setLaterPeriod((current) => !current);
              setSelection(null);
              setSubmitted(false);
            }}
            className="mx-auto mt-5 block text-xs font-medium text-[#b7c1d3] underline decoration-[#596170] underline-offset-4 hover:text-white"
          >
            {laterPeriod
              ? isAr ? "الأيام الـ14 السابقة" : "Previous 14 days"
              : isAr ? "الأيام الـ14 التالية" : "Next 14 days"}
          </button>
        </div>

        <form onSubmit={submitPreview} className="border-t border-[#30353d] bg-[#17191d] p-4 sm:p-6">
          <div className="grid gap-3 text-center sm:grid-cols-3">
            {[
              [isAr ? "تاريخ اللعبة المختار" : "You have chosen the date", selectedDay?.label[locale]],
              [isAr ? "وقت اللعبة" : "Time of the game", selection?.time],
              [isAr ? "السعر" : "Price", selectedPrice ? price(selectedPrice) : undefined],
            ].map(([label, value]) => (
              <div key={label} className="border-b border-[#30353d] pb-3">
                <span className="block text-xs font-semibold italic text-white">{label}</span>
                <strong className="mt-1 block min-h-5 text-sm italic text-red-500">{value ?? "—"}</strong>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <input required aria-label={isAr ? "الاسم" : "Name"} placeholder={isAr ? "الاسم" : "Name"} className="min-h-12 rounded bg-white px-3 text-sm text-[#181b20] outline-none focus:ring-2 focus:ring-red-500" />
            <input required type="tel" aria-label={isAr ? "الهاتف" : "Phone"} placeholder={isAr ? "الهاتف" : "Phone"} className="min-h-12 rounded bg-white px-3 text-sm text-[#181b20] outline-none focus:ring-2 focus:ring-red-500" />
            <input required type="email" aria-label={isAr ? "البريد الإلكتروني" : "Email"} placeholder={isAr ? "البريد الإلكتروني" : "Email"} className="min-h-12 rounded bg-white px-3 text-sm text-[#181b20] outline-none focus:ring-2 focus:ring-red-500" />
          </div>
          <textarea aria-label={isAr ? "رسالة" : "Message"} placeholder={isAr ? "رسالة أو ملاحظات" : "Message or notes"} rows={3} className="mt-3 w-full rounded bg-white p-3 text-sm text-[#181b20] outline-none focus:ring-2 focus:ring-red-500" />
          <div className="mt-4 grid gap-3 text-xs text-[#c5ccd7]">
            <label className="flex items-start gap-2"><input required type="checkbox" className="mt-0.5 accent-red-600" />{isAr ? "أوافق على قواعد اللعبة وشروطها." : "I agree to the game rules and conditions."}</label>
            <label className="flex items-start gap-2"><input required type="checkbox" className="mt-0.5 accent-red-600" />{isAr ? "أوافق على معالجة البيانات الشخصية." : "I consent to the processing of personal data."}</label>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[9px] uppercase tracking-[.1em] text-[#8993a3]">
              {isAr ? "عرض توضيحي محلي · لا يتم إرسال البيانات" : "Local portfolio demo · data is never submitted"}
            </p>
            <button
              type="submit"
              disabled={!selection}
              className="min-h-11 rounded bg-[#337ab7] px-5 text-sm font-semibold text-white transition hover:bg-[#ff8e00] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isAr ? "معاينة تأكيد الحجز" : "Preview booking confirmation"}
            </button>
          </div>
          <DemoStatus>
            {submitted
              ? isAr
                ? "اكتملت المعاينة بنجاح. لم يتم إنشاء حجز ولم تُرسل أي بيانات."
                : "Preview completed successfully. No booking was created and no data was sent."
              : selection
                ? isAr
                  ? "تم اختيار الموعد. أكمل الحقول المطلوبة لمعاينة التأكيد الآمن."
                  : "Slot selected. Complete the required fields to preview the safe confirmation."
                : isAr
                  ? "اختر سعراً متاحاً من الجدول للمتابعة."
                  : "Choose an available price in the schedule to continue."}
          </DemoStatus>
        </form>
      </div>
    </DemoFrame>
  );
}

export function QuesterlandDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [mode, setMode] = useState<"live" | "preview">("live");
  const [liveKey, setLiveKey] = useState(0);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2 rounded-lg border border-line bg-raised p-1.5">
        <button
          type="button"
          onClick={() => setMode("live")}
          className={`min-h-10 rounded-md px-4 text-xs font-semibold transition ${mode === "live" ? "bg-accent text-accent-ink" : "text-muted hover:text-ink"}`}
        >
          {isAr ? "النظام الفعلي" : "Live application"}
        </button>
        <button
          type="button"
          onClick={() => setMode("preview")}
          className={`min-h-10 rounded-md px-4 text-xs font-semibold transition ${mode === "preview" ? "bg-accent text-accent-ink" : "text-muted hover:text-ink"}`}
        >
          {isAr ? "معاينة آمنة" : "Safe preview"}
        </button>
      </div>

      {mode === "live" ? (
        <DemoFrame
          locale={locale}
          title={isAr ? "تطبيق حجز Questerland الفعلي" : "Live Questerland reservation application"}
          task={
            isAr
              ? "هذا هو تطبيق الإنتاج الفعلي للعبة مدرسة السحر. يعرض التوفر المباشر، ويمكن لإرسال النموذج إنشاء حجز حقيقي."
              : "This is the production School of Magic application with live availability. Submitting its form can create a real reservation."
          }
          onReset={() => setLiveKey((value) => value + 1)}
        >
          <div className="mb-4 border-s-2 border-amber-500 bg-amber-500/10 px-4 py-3 text-xs leading-6 text-ink">
            {isAr
              ? "تطبيق مباشر: لا ترسل النموذج إلا إذا كنت تريد إنشاء حجز حقيقي لدى Questerland. الواجهة الفعلية متاحة بالإنجليزية."
              : "Live application: only submit the form if you intend to create a real Questerland reservation."}
          </div>
          <QuesterlandLiveMfe key={liveKey} />
        </DemoFrame>
      ) : (
        <QuesterlandSafePreview locale={locale} />
      )}
    </div>
  );
}
