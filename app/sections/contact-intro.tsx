"use client";

import { useRef } from "react";
import { Words } from "../animations/Words";
import { useIntro } from "../animations/useIntro";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function ContactIntro() {
  const { t } = useLanguage();
  const c = t.contactPage.intro;
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  return (
    <section ref={ref} id="contact-intro" className="bg-canvas text-ink">
      <div className="container flex flex-col items-start gap-8 py-section">
        <div data-intro="marker">
          <SectionMarker index="01">{c.marker}</SectionMarker>
        </div>
        <h1 data-intro="heading" className="font-display text-title">
          <Words text={c.heading} />
        </h1>
        <p data-intro="text" className="max-w-170 font-body text-body text-ink-muted">{c.text}</p>
      </div>
    </section>
  );
}
