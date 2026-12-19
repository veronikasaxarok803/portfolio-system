"use client";

import Link from "next/link";
import { useRef } from "react";
import { Words } from "../animations/Words";
import { useReveal } from "../animations/useReveal";
import { SectionMarker } from "../components/SectionMarker";

import { useLanguage } from "../i18n/LanguageProvider";

export default function About() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} id="about" className="bg-ink text-canvas">
      <div className="container flex flex-col gap-8 py-section">
        <div className="flex flex-col gap-8">
          <div data-reveal="text">
            <SectionMarker index="03" className="text-canvas!">
              {t.about.marker}
            </SectionMarker>
          </div>
          <h2 data-reveal="heading" className="font-display text-title">
            <Words text={t.about.heading} />
          </h2>
        </div>
        <p data-reveal="text" className="max-w-170 font-body text-body text-line">
          {t.about.text}
        </p>
        <Link
          data-reveal="text"
          href="/about"
          className="self-start font-body text-body text-canvas underline outline-offset-2 hover:text-line focus-visible:outline-2 focus-visible:outline-canvas"
        >
          {t.about.more}
        </Link>
      </div>
    </section>
  );
}
