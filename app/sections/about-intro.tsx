"use client";

import { useRef } from "react";
import portrait from "@/assets/portrait.webp";
import { Words } from "../animations/Words";
import { useIntro } from "../animations/useIntro";
import { useReveal } from "../animations/useReveal";
import { PortraitCard } from "../components/PortraitCard";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function AboutIntro() {
  const { t } = useLanguage();
  const c = t.aboutPage.intro;
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  useReveal(ref);
  return (
    <section ref={ref} id="about-intro" className="bg-canvas text-ink">
      <div className="container flex flex-col gap-10 py-section lg:flex-row xl:gap-20">
        <div data-intro="photo" className="w-full flex-none md:max-w-85">
          <PortraitCard
            image={portrait}
            imageAlt={c.portraitAlt}
            name={c.portraitName}
            role={c.portraitRole}
            priority
            className="max-w-none!"
          />
        </div>
        <div className="flex flex-col items-start gap-8">
          <div data-intro="marker">
            <SectionMarker index="01">{c.marker}</SectionMarker>
          </div>
          <h1 data-intro="heading" className="font-display text-title">
            <Words text={c.heading} />
          </h1>
          <p data-intro="text" className="max-w-170 font-body text-body text-ink-muted">{c.text}</p>
        </div>
      </div>
    </section>
  );
}
