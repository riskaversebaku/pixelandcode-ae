"use client";

import { Accordion } from "@base-ui/react/accordion";
import { cmsServices as services } from "@/data/cms-services";
import { ui, type Locale } from "@/lib/i18n";

export function CapabilityAccordion({ locale }: { locale: Locale }) {
  return (
    <Accordion.Root
      defaultValue={["01"]}
      className="border-t border-line"
      aria-label={ui[locale].common.capabilitiesLabel}
    >
      {services.map((service) => (
        <Accordion.Item key={service.id} value={service.number} className="capability-item border-b border-line">
          <Accordion.Header>
            <Accordion.Trigger className="capability-trigger grid min-h-20 w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 text-start text-ink transition-colors duration-300 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
              <span className="text-[10px] tracking-[0.12em] text-muted">{service.number}</span>
              <span>
                <strong className="block text-lg font-semibold">{service.title[locale]}</strong>
                <span className="mt-1 block text-sm text-muted">{service.outcome[locale]}</span>
              </span>
              <span className="accordion-icon" aria-hidden="true" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="capability-panel">
            <div className="capability-panel-content grid gap-5 pb-7 ps-16 text-sm text-muted sm:grid-cols-[1.2fr_1fr]">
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
