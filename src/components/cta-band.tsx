import Link from "next/link";
import { Icon } from "@/components/icons";
import { cmsSettings } from "@/lib/cms-settings";
import { localizedPath } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

export function CtaBand({ locale }: { locale: Locale }) {
  const content = cmsSettings.ctaBand;

  return (
    <section className="section">
      <div className="shell">
        <div className="cta-band">
          <div className="cta-glow" aria-hidden="true" />
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              {content.eyebrow[locale]}
            </span>
            <h2>
              {content.titleStart[locale]}
              <br />
              {content.titleConnector[locale]}{" "}
              <span>{content.titleAccent[locale]}</span>
            </h2>
          </div>
          <div className="cta-copy">
            <p>{content.copy[locale]}</p>
            <Link
              className="button button-light"
              href={localizedPath(locale, "/contact")}
              data-analytics-cta="cta_band"
              data-analytics-consultation="cta_band"
            >
              {content.buttonLabel[locale]}
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
