"use client";

import { Divider } from "../components/Divider";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function AboutExperience() {
  const { t } = useLanguage();
  const c = t.aboutPage.experience;
  return (
    <section id="about-experience" className="bg-canvas text-ink">
      <div className="container">
        <Divider />
        <div className="flex flex-col gap-8 py-section">
          <SectionMarker index="02">{c.marker}</SectionMarker>
          <h2 className="font-display text-title">{c.heading}</h2>
          <p className="max-w-170 font-body text-body text-ink-muted">{c.text}</p>
        </div>
      </div>
    </section>
  );
}
