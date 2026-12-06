"use client";

import { SectionMarker } from "../components/SectionMarker";

import { useLanguage } from "../i18n/LanguageProvider";

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="bg-ink text-canvas">
      <div className="container flex flex-col gap-8 py-section">
        <div className="flex flex-col gap-8">
          <SectionMarker index="02" className="text-canvas!">
            {t.about.marker}
          </SectionMarker>
          <h2 className="font-display text-title">{t.about.heading}</h2>
        </div>
        <p className="max-w-170 font-body text-body text-line">
          {t.about.text}
        </p>
      </div>
    </section>
  );
}
