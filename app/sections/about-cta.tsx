"use client";

import { Divider } from "../components/Divider";
import { LinkButton } from "../components/LinkButton";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function AboutCta() {
  const { t } = useLanguage();
  const c = t.aboutPage.cta;
  return (
    <section id="about-cta" className="bg-canvas text-ink">
      <div className="container">
        <Divider />
        <div className="flex flex-col items-start gap-8 py-section">
          <SectionMarker index="04">{c.marker}</SectionMarker>
          <p className="max-w-201 font-display text-heading">{c.text}</p>
          <LinkButton size="lg" href="/contact" className="w-full justify-between! md:w-auto md:justify-center!">
            {c.button}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
