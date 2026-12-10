"use client";

import { useState } from "react";
import { DemoButton, DemoFrame, DemoStatus } from "./demo-ui";
import type { Locale } from "@/lib/i18n";

type RecordItem = { id: number; name: string; email: string };
const initial: RecordItem[] = [
  { id: 1, name: "Maya Chen", email: "maya@example.com" },
  { id: 2, name: "Omar Saleh", email: "omar@example.com" },
];

export function CrudDemo({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [records, setRecords] = useState(initial);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState<number | null>(null);

  function save() {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (editing) setRecords((items) => items.map((item) => item.id === editing ? { ...item, name: trimmed } : item));
    else setRecords((items) => [...items, { id: Date.now(), name: trimmed, email: `${trimmed.toLowerCase().replace(/\s+/g, ".")}@example.com` }]);
    setName("");
    setEditing(null);
  }

  return (
    <DemoFrame
      locale={locale}
      title={isAr ? "محرر سجلات محلي" : "Local record editor"}
      task={isAr ? "أضف أو عدّل أو احذف سجلاً خيالياً، ثم أعد ضبط البيانات." : "Add, edit or delete a fictional record, then reset the fixture."}
      onReset={() => { setRecords(initial); setName(""); setEditing(null); }}
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="crud-name">{isAr ? "اسم السجل" : "Record name"}</label>
        <input id="crud-name" value={name} onChange={(event) => setName(event.target.value)} placeholder={isAr ? "اسم السجل" : "Record name"} className="min-h-11 flex-1 rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" />
        <DemoButton active onClick={save} disabled={!name.trim()}>{editing ? (isAr ? "حفظ التعديل" : "Save edit") : (isAr ? "إضافة سجل" : "Add record")}</DemoButton>
      </div>
      <ul className="mt-5 divide-y divide-line rounded-lg border border-line">
        {records.length === 0 && (
          <li className="p-5 text-sm text-muted">
            {isAr ? "لا توجد سجلات. أضف سجلاً أو أعد ضبط البيانات التجريبية." : "No records. Add one or reset the sample data."}
          </li>
        )}
        {records.map((record) => (
          <li key={record.id} className="flex flex-wrap items-center justify-between gap-3 p-3">
            <div><strong className="text-sm text-ink">{record.name}</strong><span className="ms-3 text-xs text-muted"><bdi dir="ltr">{record.email}</bdi></span></div>
            <div className="flex gap-2">
              <DemoButton onClick={() => { setName(record.name); setEditing(record.id); }}>{isAr ? "تعديل" : "Edit"}</DemoButton>
              <DemoButton onClick={() => setRecords((items) => items.filter((item) => item.id !== record.id))}>{isAr ? "حذف" : "Delete"}</DemoButton>
            </div>
          </li>
        ))}
      </ul>
      <DemoStatus>{isAr ? `${records.length} سجلات · تغييرات محلية فقط.` : `${records.length} records · local changes only.`}</DemoStatus>
    </DemoFrame>
  );
}
