"use client";

import { useRef } from "react";
import { Words } from "../animations/Words";
import { useReveal } from "../animations/useReveal";
import { Divider } from "../components/Divider";
import { LinkButton } from "../components/LinkButton";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function AboutCta() {
  const { t } = useLanguage();
  const c = t.aboutPage.cta;
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} id="about-cta" className="bg-canvas text-ink">
      <div className="container">
        <div data-reveal="line">
          <Divider />
        </div>
        <div className="flex flex-col items-start gap-8 py-section">
          <div data-reveal="text">
            <SectionMarker index="04">{c.marker}</SectionMarker>
          </div>
          <p data-reveal="heading" className="max-w-201 font-display text-heading">
            <Words text={c.text} />
          </p>
          <LinkButton data-reveal="text" size="lg" href="/#contact" className="w-full justify-between! md:w-auto md:justify-center!">
            {c.button}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
