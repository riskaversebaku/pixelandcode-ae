"use client";

import { Accordion } from "@base-ui/react/accordion";
import { services } from "@/data/site-content";
import type { Locale } from "@/lib/i18n";

export function CapabilityAccordion({ locale }: { locale: Locale }) {
  const outcomes = {
    "01": locale === "ar" ? "قلّل وقت المراجعة دون التخلي عن التحكم." : "Reduce review time without losing control.",
    "02": locale === "ar" ? "انتقل من الفكرة إلى إصدار قابل للاستخدام." : "Move from idea to a usable release.",
    "03": locale === "ar" ? "قلّل نقل البيانات والعمل اليدوي." : "Reduce manual handoffs between systems.",
    "04": locale === "ar" ? "أطلق منتجاً يمكن أن ينمو مع العمل." : "Launch a product that can scale with the business.",
    "05": locale === "ar" ? "اجعل التدفقات المعقدة أوضح للفريق." : "Make complex workflows clearer for your team.",
    "06": locale === "ar" ? "أطلق بأدلة، لا بانتظار المفاجآت." : "Ship with evidence, not surprises.",
  };

  return (
    <Accordion.Root
      defaultValue={["01"]}
      className="border-t border-line"
      aria-label={locale === "ar" ? "قدرات Pixel&Code" : "Pixel&Code capabilities"}
    >
      {services.map((service) => (
        <Accordion.Item key={service.id} value={service.number} className="border-b border-line">
          <Accordion.Header>
            <Accordion.Trigger className="group grid min-h-20 w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 text-start text-ink transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
              <span className="font-mono text-[10px] tracking-[0.12em] text-muted">{service.number}</span>
              <span>
                <strong className="block text-lg font-semibold">{service.title[locale]}</strong>
                <span className="mt-1 block text-sm text-muted">{outcomes[service.number as keyof typeof outcomes]}</span>
              </span>
              <span className="grid size-9 place-items-center rounded-full border border-line-strong transition group-data-panel-open:rotate-45 group-data-panel-open:border-accent group-data-panel-open:text-accent" aria-hidden="true">+</span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-150 ease-out data-ending-style:h-0 data-starting-style:h-0">
            <div className="grid gap-5 pb-7 ps-16 text-sm text-muted sm:grid-cols-[1.2fr_1fr]">
              <p className="m-0 max-w-xl leading-7">{service.description[locale]}</p>
              <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
                {service.deliverables[locale].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-ink">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
