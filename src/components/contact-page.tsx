"use client";

import { useState, type FormEvent } from "react";
import { PageIntro } from "@/components/page-intro";
import { EMAIL, LINKEDIN } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

export function ContactPage({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [submitted, setSubmitted] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Project inquiry — ${String(data.get("company") || data.get("name") || "PIXEL & CODE website")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Business email: ${data.get("email")}`,
      `Company: ${data.get("company") || "Not provided"}`,
      `Project type: ${data.get("projectType")}`,
      `Budget / timeline: ${data.get("planning") || "Not provided"}`,
      "",
      String(data.get("description")),
    ].join("\n");
    setSubmitted(true);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <PageIntro
        eyebrow={isAr ? "تواصل معنا" : "Contact"}
        title={isAr ? "لديك تحدٍ معقد؟ لنُهندس الحل." : "Have a complex challenge? Let's engineer the solution."}
        copy={isAr
          ? "شاركنا المشكلة والنظام الحالي والنتيجة التي تريد الوصول إليها. سنعود إليك بالأسئلة المناسبة والخطوة العملية التالية."
          : "Tell us about the problem, current system and outcome you need. We will respond with the right questions and a practical next step."}
      />
      <section className="border-y border-line bg-surface py-16 sm:py-24">
        <div className="mx-auto grid w-[min(1200px,calc(100%-40px))] gap-12 lg:grid-cols-[.65fr_1.35fr] lg:gap-20">
          <aside>
            <p className="text-[10px] uppercase tracking-[.15em] text-accent">{isAr ? "اتصال مباشر" : "Direct contact"}</p>
            <a href={`mailto:${EMAIL}`} className="mt-4 block text-xl font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"><bdi>{EMAIL}</bdi></a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-muted hover:text-ink">LinkedIn ↗</a>
            <div className="mt-10 border-t border-line pt-6 text-sm leading-7 text-muted">
              <p>{isAr ? "شركة مسجلة في دبي، الإمارات العربية المتحدة." : "Registered in Dubai, United Arab Emirates."}</p>
              <p className="mt-2">{isAr ? "حضور هندسي في براغ، جمهورية التشيك." : "Engineering presence in Prague, Czech Republic."}</p>
              <p className="mt-2">{isAr ? "تعاون دولي عن بُعد." : "International remote collaboration."}</p>
            </div>
          </aside>
          <form onSubmit={submit} className="grid gap-5 rounded-xl border border-line bg-canvas p-5 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-semibold text-ink">{isAr ? "الاسم" : "Name"}<input name="name" required className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent" /></label>
              <label className="text-xs font-semibold text-ink">{isAr ? "بريد العمل" : "Business email"}<input name="email" type="email" required className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent" /></label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-semibold text-ink">{isAr ? "الشركة" : "Company"}<input name="company" className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent" /></label>
              <label className="text-xs font-semibold text-ink">{isAr ? "نوع المشروع" : "Project type"}
                <select name="projectType" required defaultValue="" className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent">
                  <option value="" disabled>{isAr ? "اختر مجالاً" : "Select an area"}</option>
                  <option>{isAr ? "هندسة الذكاء الاصطناعي" : "AI engineering"}</option>
                  <option>{isAr ? "برمجيات مخصصة" : "Custom software"}</option>
                  <option>{isAr ? "هندسة واجهات مؤسسية" : "Enterprise frontend"}</option>
                  <option>{isAr ? "أتمتة وتكامل" : "Automation and integration"}</option>
                  <option>{isAr ? "استشارة تقنية" : "Technical consulting"}</option>
                </select>
              </label>
            </div>
            <label className="text-xs font-semibold text-ink">{isAr ? "الميزانية أو الجدول الزمني — اختياري" : "Budget or timeline — optional"}<input name="planning" className="mt-2 min-h-12 w-full rounded-lg border border-line bg-raised px-4 text-sm font-normal text-ink outline-none focus:border-accent" /></label>
            <label className="text-xs font-semibold text-ink">{isAr ? "صف المشروع أو المشكلة" : "Describe the project or problem"}<textarea name="description" required rows={6} className="mt-2 w-full rounded-lg border border-line bg-raised p-4 text-sm font-normal text-ink outline-none focus:border-accent" /></label>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-xl text-[11px] leading-5 text-muted">
                {isAr ? "لا يخزن هذا الموقع البيانات. سيفتح الإرسال تطبيق البريد لديك برسالة جاهزة للمراجعة." : "This site does not store form data. Submitting opens your email application with a prepared message for review."}
              </p>
              <button type="submit" className="min-h-12 rounded-lg bg-accent px-6 text-sm font-bold text-accent-ink">{isAr ? "إنشاء رسالة" : "Create email"}</button>
            </div>
            {submitted && <p role="status" className="text-sm text-accent">{isAr ? "تم إعداد الرسالة في تطبيق البريد." : "Your message has been prepared in your email application."}</p>}
          </form>
        </div>
      </section>
    </>
  );
}
