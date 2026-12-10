import type { ReactNode } from "react";
import { PixelField } from "@/components/pixel-field";

export function PageIntro({
  eyebrow,
  title,
  copy,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  copy: string;
  aside?: ReactNode;
}) {
  return (
    <section className="motion-hero page-intro">
      <PixelField />
      <div className="page-intro-grid shell">
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
          <h1>{title}</h1>
        </div>
        <div className="page-intro-copy">
          <p>{copy}</p>
          {aside}
        </div>
      </div>
    </section>
  );
}
