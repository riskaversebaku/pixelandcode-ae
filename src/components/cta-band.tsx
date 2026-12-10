import Link from "next/link";
import { Icon } from "@/components/icons";
import { localizedPath } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

export function CtaBand({ locale }: { locale: Locale }) {
  return (
    <section className="section">
      <div className="shell">
        <div className="cta-band">
          <div className="cta-glow" aria-hidden="true" />
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              {locale === "ar" ? "بداية واضحة" : "A clear first step"}
            </span>
            <h2>
              {locale === "ar" ? (
                <>
                  حوّل الفكرة القادمة
                  <br />
                  إلى <span>خطة عملية.</span>
                </>
              ) : (
                <>
                  Turn the next idea
                  <br />
                  into a <span>practical plan.</span>
                </>
              )}
            </h2>
          </div>
          <div className="cta-copy">
            <p>
              {locale === "ar"
                ? "شاركنا المشكلة التشغيلية، النظام الحالي، والنتيجة التي تريدها. سنعود إليك بالأسئلة المناسبة والخطوة التالية."
                : "Share the business problem, your current stack and the outcome that matters. We will respond with the right questions and a sensible next step."}
            </p>
            <Link className="button button-light" href={localizedPath(locale, "/contact")}>
              {locale === "ar" ? "ابدأ المحادثة" : "Start a conversation"}
              <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
