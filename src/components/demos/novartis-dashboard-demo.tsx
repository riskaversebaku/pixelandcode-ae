"use client";

import { useId, useMemo, useState } from "react";
import * as d3 from "d3";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
} from "@tanstack/react-table";
import { DemoFrame } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

type Range = "all" | "h1" | "h2";
type Region = "Europe" | "North America" | "Asia Pacific" | "Latin America" | "Middle East";
type Status = "on-track" | "watch" | "over" | "unposted";
type SeriesKey = "actual" | "plan" | "forecast";

type FinanceRow = {
  id: string;
  costCentre: string;
  workstream: string;
  vendor: string;
  owner: string;
  region: Region;
  monthIndex: number;
  period: string;
  budget: number;
  actual: number;
  forecast: number;
  status: Status;
};

const months = [
  { label: { ar: "يناير", en: "Jan" }, period: "2026-01" },
  { label: { ar: "فبراير", en: "Feb" }, period: "2026-02" },
  { label: { ar: "مارس", en: "Mar" }, period: "2026-03" },
  { label: { ar: "أبريل", en: "Apr" }, period: "2026-04" },
  { label: { ar: "مايو", en: "May" }, period: "2026-05" },
  { label: { ar: "يونيو", en: "Jun" }, period: "2026-06" },
  { label: { ar: "يوليو", en: "Jul" }, period: "2026-07" },
  { label: { ar: "أغسطس", en: "Aug" }, period: "2026-08" },
  { label: { ar: "سبتمبر", en: "Sep" }, period: "2026-09" },
  { label: { ar: "أكتوبر", en: "Oct" }, period: "2026-10" },
  { label: { ar: "نوفمبر", en: "Nov" }, period: "2026-11" },
  { label: { ar: "ديسمبر", en: "Dec" }, period: "2026-12" },
] as const;

const regions: Region[] = ["Europe", "North America", "Asia Pacific", "Latin America", "Middle East"];
const workstreams = [
  { code: "R&D", weight: 1.4 },
  { code: "Commercial", weight: 1.15 },
  { code: "Technology", weight: 0.9 },
  { code: "Operations", weight: 0.78 },
] as const;
const vendors = [
  "Helix Consulting",
  "Northstar Labs",
  "Arbor Systems",
  "Vertex Services",
  "Atlas Data",
  "Cedar Technologies",
];
const owners = ["A. Laurent", "M. Novak", "S. Weber", "J. Martin", "E. Rossi", "L. Fischer"];
const regionColors: Record<Region, string> = {
  Europe: "#0d7f78",
  "North America": "#4b76d1",
  "Asia Pacific": "#d29b42",
  "Latin America": "#b85f74",
  "Middle East": "#77965a",
};

function pseudoRandom(seed: number) {
  const value = Math.sin(seed * 91.731) * 43758.5453;
  return value - Math.floor(value);
}

const allRows: FinanceRow[] = months.flatMap((month, monthIndex) =>
  regions.flatMap((region, regionIndex) =>
    workstreams.map((workstream, workstreamIndex) => {
      const seed = monthIndex * 97 + regionIndex * 23 + workstreamIndex * 11 + 7;
      const base = 145_000 * workstream.weight * (1 + regionIndex * 0.08);
      const budget = Math.round((base + pseudoRandom(seed) * 68_000) / 500) * 500;
      const ratio = 0.74 + pseudoRandom(seed + 5) * 0.38;
      const actual = Math.round((budget * ratio) / 100) * 100;
      const forecast = Math.round((budget * (ratio + 0.04 + pseudoRandom(seed + 10) * 0.1)) / 100) * 100;
      const status: Status =
        monthIndex > 9 && pseudoRandom(seed + 20) > 0.72
          ? "unposted"
          : ratio > 1
            ? "over"
            : ratio > 0.94
              ? "watch"
              : "on-track";
      return {
        id: `FIN-${String(monthIndex + 1).padStart(2, "0")}-${String(regionIndex + 1)}${String(workstreamIndex + 1)}`,
        costCentre: `${workstream.code}-${110 + regionIndex * 20 + workstreamIndex}`,
        workstream: workstream.code,
        vendor: vendors[(seed + workstreamIndex) % vendors.length],
        owner: owners[(seed + regionIndex) % owners.length],
        region,
        monthIndex,
        period: month.period,
        budget,
        actual,
        forecast,
        status,
      };
    }),
  ),
);

const statusStyles: Record<Status, string> = {
  "on-track": "border-[#b7d7ca] bg-[#e8f4ef] text-[#14634f]",
  watch: "border-[#ead7aa] bg-[#fbf5e5] text-[#7b5a17]",
  over: "border-[#edc0ba] bg-[#fbeceb] text-[#94382e]",
  unposted: "border-[#cbd4d1] bg-[#f1f3f2] text-[#58625f]",
};

const copy = {
  en: {
    title: "Financial operations dashboard",
    task: "Explore a fictional 240-line enterprise finance dataset. Filter the portfolio, inspect the D3 trend, and sort the TanStack Table.",
    period: "Reporting period",
    all: "Full year",
    h1: "H1",
    h2: "H2",
    region: "Region",
    allRegions: "All regions",
    budget: "Planned budget",
    actual: "Actual spend",
    forecast: "Forecast",
    lines: "Cost lines",
    utilization: "Budget utilisation",
    monthly: "Spend trajectory",
    monthlyCopy: "Monthly actuals, plan and forecast · EUR",
    allocation: "Regional allocation",
    allocationCopy: "Actual spend by region",
    tableTitle: "Cost centre ledger",
    search: "Search vendor, owner or cost centre",
    status: "Status",
    allStatuses: "All statuses",
    statuses: { "on-track": "On track", watch: "Watch", over: "Over budget", unposted: "Unposted" },
    costCentre: "Cost centre",
    workstream: "Workstream",
    vendor: "Vendor",
    owner: "Owner",
    month: "Month",
    variance: "Variance",
    actions: "Details",
    view: "Open",
    selected: "Selected record",
    previous: "Previous",
    next: "Next",
    page: "Page",
    of: "of",
    rows: "rows",
    technologies: "React · TypeScript · D3.js · TanStack Table · Next.js",
    note: "Illustrative sample data. No Novartis data or real financial information is shown.",
  },
  ar: {
    title: "لوحة العمليات المالية",
    task: "استكشف مجموعة خيالية تضم 240 بند تكلفة مؤسسي. صفّ المحفظة، وافحص مخطط D3، وافرز الجدول المبني على TanStack Table.",
    period: "فترة التقرير",
    all: "السنة كاملة",
    h1: "النصف الأول",
    h2: "النصف الثاني",
    region: "المنطقة",
    allRegions: "كل المناطق",
    budget: "الميزانية المخططة",
    actual: "الإنفاق الفعلي",
    forecast: "التوقعات",
    lines: "بنود التكلفة",
    utilization: "استهلاك الميزانية",
    monthly: "مسار الإنفاق",
    monthlyCopy: "الإنفاق الشهري والخطة والتوقعات · EUR",
    allocation: "التوزيع الإقليمي",
    allocationCopy: "الإنفاق الفعلي حسب المنطقة",
    tableTitle: "سجل مراكز التكلفة",
    search: "ابحث في المورد أو المسؤول أو مركز التكلفة",
    status: "الحالة",
    allStatuses: "كل الحالات",
    statuses: { "on-track": "ضمن الخطة", watch: "للمتابعة", over: "تجاوز الميزانية", unposted: "غير مرحّل" },
    costCentre: "مركز التكلفة",
    workstream: "مسار العمل",
    vendor: "المورد",
    owner: "المسؤول",
    month: "الشهر",
    variance: "الفرق",
    actions: "التفاصيل",
    view: "فتح",
    selected: "السجل المحدد",
    previous: "السابق",
    next: "التالي",
    page: "صفحة",
    of: "من",
    rows: "سجل",
    technologies: "React · TypeScript · D3.js · TanStack Table · Next.js",
    note: "بيانات تجريبية توضيحية. لا تظهر أي بيانات من Novartis أو معلومات مالية حقيقية.",
  },
} as const;

const columnHelper = createColumnHelper<FinanceRow>();

function regionLabel(region: Region, isAr: boolean) {
  if (!isAr) return region;
  return {
    Europe: "أوروبا",
    "North America": "أمريكا الشمالية",
    "Asia Pacific": "آسيا والمحيط الهادئ",
    "Latin America": "أمريكا اللاتينية",
    "Middle East": "الشرق الأوسط",
  }[region];
}

function compactCurrency(value: number, isAr: boolean) {
  const millions = (value / 1_000_000).toFixed(1).replace(/\.0$/, "");
  return isAr ? `${millions} مليون €` : `€${millions}m`;
}

export function NovartisDashboardDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const text = copy[locale];
  const localeTag = isAr ? "ar-AE" : "en-GB";
  const [range, setRange] = useState<Range>("all");
  const [region, setRegion] = useState<Region | "all">("all");
  const [status, setStatus] = useState<Status | "all">("all");
  const [search, setSearch] = useState("");
  const [sorting, setSorting] = useState<SortingState>([{ id: "actual", desc: true }]);
  const [series, setSeries] = useState<Record<SeriesKey, boolean>>({ actual: true, plan: true, forecast: true });
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [selectedRow, setSelectedRow] = useState<FinanceRow | null>(null);
  const firstGradientId = useId().replace(/:/g, "");
  const areaGradientId = `finance-area-${firstGradientId}`;

  const rangeRows = useMemo(() => {
    const maxMonth = range === "h1" ? 5 : range === "h2" ? 11 : 11;
    const minMonth = range === "h2" ? 6 : 0;
    return allRows.filter((row) => row.monthIndex >= minMonth && row.monthIndex <= maxMonth);
  }, [range]);

  const filteredRows = useMemo(
    () =>
      rangeRows.filter(
        (row) => (region === "all" || row.region === region) && (status === "all" || row.status === status),
      ),
    [rangeRows, region, status],
  );

  const monthly = useMemo(
    () =>
      months
        .map((month, monthIndex) => {
          const rows = rangeRows.filter(
            (row) => row.monthIndex === monthIndex && (region === "all" || row.region === region),
          );
          return {
            monthIndex,
            label: month.label[locale],
            actual: d3.sum(rows, (row) => row.actual),
            plan: d3.sum(rows, (row) => row.budget),
            forecast: d3.sum(rows, (row) => row.forecast),
          };
        })
        .filter((_, index) => (range === "h1" ? index <= 5 : range === "h2" ? index >= 6 : true)),
    [locale, range, rangeRows, region],
  );

  const totals = useMemo(
    () => ({
      budget: d3.sum(filteredRows, (row) => row.budget),
      actual: d3.sum(filteredRows, (row) => row.actual),
      forecast: d3.sum(filteredRows, (row) => row.forecast),
      count: filteredRows.length,
    }),
    [filteredRows],
  );

  const allocation = useMemo(
    () =>
      regions.map((item) => ({
        region: item,
        value: d3.sum(
          rangeRows.filter((row) => row.region === item),
          (row) => row.actual,
        ),
      })),
    [rangeRows],
  );

  const fullCurrency = useMemo(
    () =>
      new Intl.NumberFormat(localeTag, {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0,
      }),
    [localeTag],
  );

  const columns = useMemo(
    () => [
      columnHelper.accessor("costCentre", { header: text.costCentre }),
      columnHelper.accessor("workstream", { header: text.workstream }),
      columnHelper.accessor("vendor", { header: text.vendor }),
      columnHelper.accessor("owner", { header: text.owner }),
      columnHelper.accessor("period", {
        header: text.month,
        cell: ({ getValue }) => months.find((month) => month.period === getValue())?.label[locale],
      }),
      columnHelper.accessor("budget", {
        header: text.budget,
        cell: ({ getValue }) => <bdi>{fullCurrency.format(getValue())}</bdi>,
      }),
      columnHelper.accessor("actual", {
        header: text.actual,
        cell: ({ getValue }) => <bdi>{fullCurrency.format(getValue())}</bdi>,
      }),
      columnHelper.accessor((row) => row.actual - row.budget, {
        id: "variance",
        header: text.variance,
        cell: ({ getValue }) => {
          const value = getValue();
          return <bdi className={value > 0 ? "text-[#a14337]" : "text-[#166553]"}>{fullCurrency.format(value)}</bdi>;
        },
      }),
      columnHelper.accessor("status", {
        header: text.status,
        sortingFn: "alphanumeric",
        cell: ({ getValue }) => (
          <span className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold ${statusStyles[getValue()]}`}>
            {text.statuses[getValue()]}
          </span>
        ),
      }),
      columnHelper.display({
        id: "actions",
        header: text.actions,
        cell: ({ row }) => (
          <button
            type="button"
            onClick={() => setSelectedRow(row.original)}
            aria-label={`${text.view}: ${row.original.vendor} ${row.original.costCentre}`}
            className="min-h-9 rounded-md border border-[#cbd3cf] px-3 text-[11px] font-semibold text-[#16483f] hover:border-[#0d7f78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7f78]"
          >
            {text.view}
          </button>
        ),
      }),
    ],
    [fullCurrency, locale, text],
  );

  const table = useReactTable({
    data: filteredRows,
    columns,
    state: { sorting, globalFilter: search },
    onSortingChange: setSorting,
    onGlobalFilterChange: setSearch,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 8 } },
  });

  const chartWidth = 760;
  const chartHeight = 300;
  const margin = { top: 28, right: 20, bottom: 42, left: 62 };
  const maxValue = d3.max(monthly, (item) => Math.max(item.actual, item.plan, item.forecast)) || 1;
  const x = d3.scalePoint().domain(monthly.map((item) => String(item.monthIndex))).range([margin.left, chartWidth - margin.right]);
  const y = d3.scaleLinear().domain([0, maxValue * 1.12]).nice().range([chartHeight - margin.bottom, margin.top]);
  const line = (key: SeriesKey) =>
    d3
      .line<(typeof monthly)[number]>()
      .x((item) => x(String(item.monthIndex)) || 0)
      .y((item) => y(item[key]))
      .curve(d3.curveMonotoneX)(monthly) || "";
  const area = d3
    .area<(typeof monthly)[number]>()
    .x((item) => x(String(item.monthIndex)) || 0)
    .y0(chartHeight - margin.bottom)
    .y1((item) => y(item.actual))
    .curve(d3.curveMonotoneX)(monthly) || "";
  const pie = d3
    .pie<(typeof allocation)[number]>()
    .value((item) => item.value)
    .sort(null)(allocation);
  const arc = d3
    .arc<d3.PieArcDatum<(typeof allocation)[number]>>()
    .innerRadius(54)
    .outerRadius(82)
    .cornerRadius(4);
  const hovered = hoveredMonth === null ? null : monthly.find((item) => item.monthIndex === hoveredMonth);

  function reset() {
    setRange("all");
    setRegion("all");
    setStatus("all");
    setSearch("");
    setSorting([{ id: "actual", desc: true }]);
    setSeries({ actual: true, plan: true, forecast: true });
    setSelectedRow(null);
    setHoveredMonth(null);
  }

  return (
    <DemoFrame locale={locale} title={text.title} task={text.task} onReset={reset}>
      <div data-dashboard-id="novartis-finance" className="overflow-hidden rounded-xl border border-[#cdd5d0] bg-[#f4f5f1] text-[#16211e] shadow-[0_24px_80px_rgba(0,0,0,.22)]">
        <div className="flex flex-col gap-4 border-b border-[#d4dad6] bg-[#0d302e] p-4 text-white sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div>
            <span className="text-[9px] uppercase tracking-[0.16em] text-[#a9c4bd]">PIXEL & CODE / Enterprise analytics</span>
            <h4 className="mt-1 text-xl font-semibold">{isAr ? "نظرة مالية مؤسسية" : "Enterprise financial overview"}</h4>
          </div>
          <div className="flex flex-wrap gap-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#c6d8d3]">
            {["React", "TypeScript", "D3.js", "TanStack Table", "Next.js"].map((item) => (
              <span key={item} className="rounded-full border border-white/15 px-2.5 py-1">{item}</span>
            ))}
          </div>
        </div>

        <div className="border-b border-[#d7ddd9] bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="me-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#65706c]">{text.period}</span>
            {(["all", "h1", "h2"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRange(item)}
                aria-pressed={range === item}
                className={`min-h-9 rounded-full px-3 text-xs font-semibold ${range === item ? "bg-[#0d7f78] text-white" : "border border-[#cbd3cf] bg-white text-[#45504c] hover:border-[#0d7f78]"}`}
              >
                {text[item]}
              </button>
            ))}
            <label className="ms-auto flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#65706c]">
              {text.region}
              <select
                value={region}
                onChange={(event) => setRegion(event.target.value as Region | "all")}
                className="min-h-9 rounded-md border border-[#cbd3cf] bg-white px-2 text-xs font-medium normal-case tracking-normal text-[#16211e]"
              >
                <option value="all">{text.allRegions}</option>
                {regions.map((item) => <option key={item} value={item}>{regionLabel(item, isAr)}</option>)}
              </select>
            </label>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [text.budget, totals.budget, "text-[#344943]"],
              [text.actual, totals.actual, "text-[#0d7f78]"],
              [text.forecast, totals.forecast, "text-[#b4781d]"],
              [text.lines, totals.count, "text-[#283430]"],
            ].map(([label, value, color]) => (
              <div key={String(label)} className="rounded-lg border border-[#dbe0dc] bg-[#fbfcfa] p-3">
                <span className="text-[9px] font-semibold uppercase tracking-[0.1em] text-[#6e7773]">{label}</span>
                <strong className={`mt-2 block text-xl font-semibold ${color}`}>
                  {label === text.lines ? new Intl.NumberFormat(localeTag).format(Number(value)) : compactCurrency(Number(value), isAr)}
                </strong>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 p-4 sm:p-5 xl:grid-cols-[1.35fr_.65fr]">
          <section className="rounded-xl border border-[#d6dcd8] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h5 className="text-sm font-semibold">{text.monthly}</h5>
                <p className="mt-1 text-[10px] text-[#727b77]">{text.monthlyCopy}</p>
              </div>
              <div className="flex gap-2">
                {(["actual", "plan", "forecast"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={series[item]}
                    onClick={() => setSeries((current) => ({ ...current, [item]: !current[item] }))}
                    className={`flex items-center gap-1.5 text-[10px] font-semibold ${series[item] ? "opacity-100" : "opacity-40"}`}
                  >
                    <i className="size-2 rounded-full" style={{ background: item === "actual" ? "#0d7f78" : item === "plan" ? "#8b9691" : "#d49a3a" }} />
                    {item === "plan" ? text.budget : text[item]}
                  </button>
                ))}
              </div>
            </div>
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="mt-4 w-full touch-none"
              role="img"
              aria-labelledby={`${areaGradientId}-title`}
            >
              <title id={`${areaGradientId}-title`}>{text.monthly}</title>
              <defs>
                <linearGradient id={areaGradientId} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#0d7f78" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#0d7f78" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              {y.ticks(4).map((tick) => (
                <g key={tick}>
                  <line x1={margin.left} x2={chartWidth - margin.right} y1={y(tick)} y2={y(tick)} stroke="#e1e5e2" strokeDasharray="3 5" />
                  <text x={margin.left - 10} y={y(tick) + 4} textAnchor="end" fill="#7a837f" fontSize="9">{compactCurrency(tick, isAr)}</text>
                </g>
              ))}
              {monthly.map((item) => {
                const px = x(String(item.monthIndex)) || 0;
                return (
                  <text key={item.monthIndex} x={px} y={chartHeight - 16} textAnchor="middle" fill="#737d78" fontSize="9">
                    {item.label}
                  </text>
                );
              })}
              {series.actual && <path d={area} fill={`url(#${areaGradientId})`} />}
              {series.plan && <path d={line("plan")} fill="none" stroke="#8b9691" strokeWidth="2" strokeDasharray="5 6" />}
              {series.forecast && <path d={line("forecast")} fill="none" stroke="#d49a3a" strokeWidth="2" strokeDasharray="2 5" />}
              {series.actual && <path d={line("actual")} fill="none" stroke="#0d7f78" strokeWidth="3" strokeLinecap="round" />}
              {hovered && (
                <g>
                  <line x1={x(String(hovered.monthIndex)) || 0} x2={x(String(hovered.monthIndex)) || 0} y1={margin.top} y2={chartHeight - margin.bottom} stroke="#9aa39f" strokeDasharray="3 4" />
                  {series.actual && <circle cx={x(String(hovered.monthIndex)) || 0} cy={y(hovered.actual)} r="5" fill="#fff" stroke="#0d7f78" strokeWidth="3" />}
                </g>
              )}
              <g
                role="slider"
                tabIndex={0}
                aria-label={isAr ? "فحص الأشهر على المخطط" : "Inspect chart by month"}
                aria-valuemin={0}
                aria-valuemax={monthly.length - 1}
                aria-valuenow={hoveredMonth ?? monthly[0].monthIndex}
                aria-valuetext={hovered?.label}
                onFocus={() => setHoveredMonth((current) => current ?? monthly[0].monthIndex)}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                  event.preventDefault();
                  const currentIndex = monthly.findIndex((item) => item.monthIndex === (hoveredMonth ?? monthly[0].monthIndex));
                  const direction = event.key === "ArrowRight" ? 1 : -1;
                  const nextIndex = Math.min(Math.max(currentIndex + direction, 0), monthly.length - 1);
                  setHoveredMonth(monthly[nextIndex].monthIndex);
                }}
              >
                <rect
                  x={margin.left}
                  y={margin.top}
                  width={chartWidth - margin.left - margin.right}
                  height={chartHeight - margin.top - margin.bottom}
                  fill="transparent"
                  onPointerMove={(event) => {
                    const bounds = event.currentTarget.ownerSVGElement?.getBoundingClientRect();
                    if (!bounds) return;
                    const pointerX = ((event.clientX - bounds.left) / bounds.width) * chartWidth;
                    const nearest = monthly.reduce((best, item) => {
                      const bestDistance = Math.abs((x(String(best.monthIndex)) || 0) - pointerX);
                      const distance = Math.abs((x(String(item.monthIndex)) || 0) - pointerX);
                      return distance < bestDistance ? item : best;
                    }, monthly[0]);
                    setHoveredMonth(nearest.monthIndex);
                  }}
                  onPointerLeave={() => setHoveredMonth(null)}
                />
              </g>
            </svg>
            <p aria-live="polite" className="mt-2 min-h-5 text-[10px] text-[#65706c]">
              {hovered
                ? `${hovered.label}: ${text.actual} ${fullCurrency.format(hovered.actual)} · ${text.budget} ${fullCurrency.format(hovered.plan)} · ${text.forecast} ${fullCurrency.format(hovered.forecast)}`
                : text.monthlyCopy}
            </p>
          </section>

          <section className="rounded-xl border border-[#d6dcd8] bg-white p-4 sm:p-5">
            <h5 className="text-sm font-semibold">{text.allocation}</h5>
            <p className="mt-1 text-[10px] text-[#727b77]">{text.allocationCopy}</p>
            <div className="mt-2 flex justify-center">
              <svg viewBox="0 0 220 220" className="w-full max-w-[240px]" role="img" aria-label={text.allocation}>
                <g transform="translate(110 110)">
                  {pie.map((slice) => (
                    <path
                      key={slice.data.region}
                      d={arc(slice) || ""}
                      fill={regionColors[slice.data.region]}
                      opacity={region === "all" || region === slice.data.region ? 1 : 0.25}
                    />
                  ))}
                  <text textAnchor="middle" y="-2" fill="#64706b" fontSize="8" letterSpacing="1">{text.actual}</text>
                  <text textAnchor="middle" y="19" fill="#16211e" fontSize="18" fontWeight="700">{compactCurrency(totals.actual, isAr)}</text>
                </g>
              </svg>
            </div>
            <div className="mt-2 space-y-1.5">
              {allocation.map((item) => (
                <button
                  key={item.region}
                  type="button"
                  onClick={() => setRegion(region === item.region ? "all" : item.region)}
                  className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-start text-[10px] ${region === item.region ? "bg-[#edf3f0]" : "hover:bg-[#f5f7f5]"}`}
                >
                  <span className="flex items-center gap-2"><i className="size-2 rounded-full" style={{ background: regionColors[item.region] }} />{regionLabel(item.region, isAr)}</span>
                  <bdi className="font-mono">{compactCurrency(item.value, isAr)}</bdi>
                </button>
              ))}
            </div>
          </section>
        </div>

        <section className="border-t border-[#d7ddd9] bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h5 className="text-sm font-semibold">{text.tableTitle}</h5>
              <p className="mt-1 text-[10px] text-[#727b77]">{text.technologies}</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-[minmax(220px,1fr)_180px]">
              <label className="sr-only" htmlFor={`finance-search-${firstGradientId}`}>{text.search}</label>
              <input
                id={`finance-search-${firstGradientId}`}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={text.search}
                className="min-h-10 rounded-md border border-[#cbd3cf] bg-white px-3 text-xs text-[#16211e] placeholder:text-[#8b9490] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7f78]"
              />
              <label className="sr-only" htmlFor={`finance-status-${firstGradientId}`}>{text.status}</label>
              <select
                id={`finance-status-${firstGradientId}`}
                value={status}
                onChange={(event) => setStatus(event.target.value as Status | "all")}
                className="min-h-10 rounded-md border border-[#cbd3cf] bg-white px-3 text-xs text-[#16211e]"
              >
                <option value="all">{text.allStatuses}</option>
                {(Object.keys(text.statuses) as Status[]).map((item) => <option key={item} value={item}>{text.statuses[item]}</option>)}
              </select>
            </div>
          </div>

          <div className="mt-4 hidden overflow-x-auto rounded-lg border border-[#d9dfdb] md:block">
            <table className="w-full min-w-[980px] border-collapse text-start text-[11px]">
              <caption className="sr-only">{text.tableTitle}</caption>
              <thead className="bg-[#f2f5f2] text-[#65706c]">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        aria-sort={header.column.getIsSorted() === "asc" ? "ascending" : header.column.getIsSorted() === "desc" ? "descending" : "none"}
                        className="border-b border-[#d9dfdb] px-3 py-2 text-start font-semibold uppercase tracking-[0.06em]"
                      >
                        {header.isPlaceholder ? null : (
                          <button type="button" onClick={header.column.getToggleSortingHandler()} className="flex items-center gap-1">
                            {flexRender(header.column.columnDef.header, header.getContext())}
                            {header.column.getIsSorted() ? <span aria-hidden="true">{header.column.getIsSorted() === "asc" ? "↑" : "↓"}</span> : null}
                          </button>
                        )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className={`border-b border-[#e5e9e6] last:border-0 hover:bg-[#f7faf8] ${selectedRow?.id === row.original.id ? "bg-[#edf5f1]" : ""}`}>
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-3 py-2.5 text-[#34423e]">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 grid gap-3 md:hidden">
            {table.getRowModel().rows.map((row) => {
              const record = row.original;
              return (
                <article key={row.id} className="rounded-lg border border-[#d9dfdb] bg-[#fbfcfa] p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[9px] text-[#6e7773]">{record.costCentre}</span>
                      <h6 className="mt-1 text-sm font-semibold text-[#16211e]">{record.vendor}</h6>
                    </div>
                    <span className={`rounded-full border px-2 py-1 text-[9px] font-semibold ${statusStyles[record.status]}`}>
                      {text.statuses[record.status]}
                    </span>
                  </div>
                  <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-[10px]">
                    <div><dt className="text-[#75807b]">{text.actual}</dt><dd className="mt-1 font-semibold text-[#0d7f78]"><bdi>{fullCurrency.format(record.actual)}</bdi></dd></div>
                    <div><dt className="text-[#75807b]">{text.budget}</dt><dd className="mt-1 font-semibold text-[#34423e]"><bdi>{fullCurrency.format(record.budget)}</bdi></dd></div>
                    <div><dt className="text-[#75807b]">{text.region}</dt><dd className="mt-1 text-[#34423e]">{regionLabel(record.region, isAr)}</dd></div>
                    <div><dt className="text-[#75807b]">{text.month}</dt><dd className="mt-1 text-[#34423e]">{months.find((month) => month.period === record.period)?.label[locale]}</dd></div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => setSelectedRow(record)}
                    aria-label={`${text.view}: ${record.vendor} ${record.costCentre}`}
                    className="mt-3 min-h-9 w-full rounded-md border border-[#b7c4bf] text-[11px] font-semibold text-[#16483f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7f78]"
                  >
                    {text.view}
                  </button>
                </article>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[10px] text-[#68736e]">
            <span>
              {new Intl.NumberFormat(localeTag).format(table.getFilteredRowModel().rows.length)} {text.rows}
            </span>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="min-h-9 rounded-md border border-[#cbd3cf] px-3 disabled:opacity-35">{text.previous}</button>
              <span>{text.page} {table.getState().pagination.pageIndex + 1} {text.of} {table.getPageCount()}</span>
              <button type="button" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="min-h-9 rounded-md border border-[#cbd3cf] px-3 disabled:opacity-35">{text.next}</button>
            </div>
          </div>

          {selectedRow && (
            <div role="status" aria-live="polite" className="mt-4 grid gap-3 rounded-lg border border-[#b9ccc5] bg-[#edf4f0] p-4 sm:grid-cols-[1fr_auto]">
              <div>
                <span className="text-[9px] uppercase tracking-[0.12em] text-[#65706c]">{text.selected}</span>
                <h6 className="mt-1 font-semibold">{selectedRow.vendor} · {selectedRow.costCentre}</h6>
                <p className="mt-1 text-xs leading-6 text-[#58645f]">
                  {regionLabel(selectedRow.region, isAr)} · {selectedRow.workstream} · {selectedRow.owner} · {text.actual} {fullCurrency.format(selectedRow.actual)}
                </p>
              </div>
              <button type="button" onClick={() => setSelectedRow(null)} className="self-center text-xs font-semibold underline underline-offset-4">{isAr ? "إغلاق" : "Close"}</button>
            </div>
          )}

          <p className="mt-4 text-[9px] uppercase tracking-[0.08em] text-[#7d8682]">{text.note}</p>
        </section>
      </div>
    </DemoFrame>
  );
}
