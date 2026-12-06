"use client";

import portrait from "@/assets/portrait.webp";
import { PortraitCard } from "../components/PortraitCard";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function AboutIntro() {
  const { t } = useLanguage();
  const c = t.aboutPage.intro;
  return (
    <section id="about-intro" className="bg-canvas text-ink">
      <div className="container flex flex-col gap-10 py-section lg:flex-row xl:gap-20">
        <PortraitCard
          image={portrait}
          imageAlt={c.portraitAlt}
          name={c.portraitName}
          role={c.portraitRole}
          priority
          className="max-w-none! md:max-w-85!"
        />
        <div className="flex flex-col items-start gap-8">
          <SectionMarker index="01">{c.marker}</SectionMarker>
          <h1 className="font-display text-title">{c.heading}</h1>
          <p className="max-w-170 font-body text-body text-ink-muted">{c.text}</p>
        </div>
      </div>
    </section>
  );
}
