"use client";

import { useRef } from "react";
import portrait from "@/assets/portrait.webp";
import { Words } from "../animations/Words";
import { useIntro } from "../animations/useIntro";
import { useReveal } from "../animations/useReveal";
import { Divider } from "../components/Divider";
import { LinkButton } from "../components/LinkButton";
import { PortraitCard } from "../components/PortraitCard";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function Hero() {
  const { lang, t } = useLanguage();
  // Українське ім'я запасним шрифтом ширше: на 1024 у великому розмірі воно не вміщається в один рядок.
  const nameSize = lang === "uk" ? "xl:text-display" : "lg:text-display";
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  useReveal(ref);
  return (
    <section ref={ref} id="hero" className="intro">
      <div className="flex flex-col gap-6 pt-10 md:pt-16">
        <div
          data-intro="marker"
          className="flex flex-col items-start justify-between gap-3 font-ui text-label md:flex-row md:items-center"
        >
          <SectionMarker index="01">{t.hero.marker}</SectionMarker>
          <span className="text-ink-muted">{t.hero.volume}</span>
        </div>

        <h1 data-intro="heading" className={`font-display text-display-sm ${nameSize}`}>
          <Words text={t.hero.name} />
        </h1>
        <div data-intro="text">
          <Divider />
        </div>

        <div className="flex flex-col justify-between gap-10 pt-2 lg:flex-row lg:items-center lg:gap-10 xl:gap-20">
          <div className="flex max-w-201 flex-col items-start gap-6">
            <h2 data-intro="text" className="font-display text-heading">{t.hero.heading}</h2>
            <p data-intro="text" className="max-w-188 font-body text-body text-ink-muted">
              {t.hero.text}
            </p>
            <div data-intro="actions" className="flex w-full flex-col gap-4 pt-2 md:w-auto md:flex-row md:flex-wrap">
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

          <div data-intro="photo" className="w-full flex-none lg:max-w-85">
            <PortraitCard
              image={portrait}
              imageAlt={t.hero.portraitAlt}
              name={t.hero.portraitName}
              role={t.hero.portraitRole}
              priority
              className="max-w-none!"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
