"use client";

import portrait from "@/assets/portrait.webp";
import { Divider } from "../components/Divider";
import { LinkButton } from "../components/LinkButton";
import { PortraitCard } from "../components/PortraitCard";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section id="hero" className="intro">
      <div className="flex flex-col gap-6 pt-10 md:pt-16">
        <div className="flex flex-col items-start justify-between gap-3 font-ui text-label md:flex-row md:items-center">
          <SectionMarker index="01">{t.hero.marker}</SectionMarker>
          <span className="text-ink-muted">{t.hero.volume}</span>
        </div>

        <h1 className="font-display text-display-sm lg:text-display">{t.hero.name}</h1>
        <Divider />

        <div className="flex flex-col justify-between gap-10 pt-2 lg:flex-row lg:gap-10 xl:gap-20">
          <div className="flex max-w-201 flex-col items-start gap-6">
            <h2 className="font-display text-heading">{t.hero.heading}</h2>
            <p className="max-w-188 font-body text-body text-ink-muted">
              {t.hero.text}
            </p>
            <div className="flex w-full flex-col gap-4 pt-2 md:w-auto md:flex-row md:flex-wrap">
              <LinkButton href="/#contact" className="w-full justify-between! md:w-auto md:justify-center!">
                {t.hero.write}
              </LinkButton>
              <LinkButton
                variant="secondary"
                href="/#services"
                className="w-full justify-between! md:w-auto md:justify-center!"
              >
                {t.hero.help}
              </LinkButton>
            </div>
          </div>

          <PortraitCard
            image={portrait}
            imageAlt={t.hero.portraitAlt}
            name={t.hero.portraitName}
            role={t.hero.portraitRole}
            priority
            className="max-w-none! lg:max-w-85!"
          />
        </div>
      </div>
    </section>
  );
}
