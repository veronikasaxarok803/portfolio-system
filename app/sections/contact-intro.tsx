"use client";

import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function ContactIntro() {
  const { t } = useLanguage();
  const c = t.contactPage.intro;
  return (
    <section id="contact-intro" className="bg-canvas text-ink">
      <div className="container flex flex-col items-start gap-8 py-section">
        <SectionMarker index="01">{c.marker}</SectionMarker>
        <h1 className="font-display text-title">{c.heading}</h1>
        <p className="max-w-170 font-body text-body text-ink-muted">{c.text}</p>
      </div>
    </section>
  );
}
