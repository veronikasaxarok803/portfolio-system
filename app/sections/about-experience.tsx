"use client";

import { useRef } from "react";
import { Words } from "../animations/Words";
import { useReveal } from "../animations/useReveal";
import { Divider } from "../components/Divider";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function AboutExperience() {
  const { t } = useLanguage();
  const c = t.aboutPage.experience;
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} id="about-experience" className="bg-canvas text-ink">
      <div className="container">
        <div data-reveal="line">
          <Divider />
        </div>
        <div className="flex flex-col gap-8 py-section">
          <div data-reveal="text">
            <SectionMarker index="02">{c.marker}</SectionMarker>
          </div>
          <h2 data-reveal="heading" className="font-display text-title">
            <Words text={c.heading} />
          </h2>
          <p data-reveal="text" className="max-w-170 font-body text-body text-ink-muted">{c.text}</p>
        </div>
      </div>
    </section>
  );
}
