"use client";

import { useRef } from "react";
import { Words } from "../animations/Words";
import { useIntro } from "../animations/useIntro";
import { LinkButton } from "../components/LinkButton";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

/** Сторінка 404: невідома адреса, неіснуючий кейс або чернетка поза превʼю. */
export default function NotFoundView() {
  const { t } = useLanguage();
  const c = t.notFoundPage;
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  return (
    <section ref={ref} id="not-found" className="bg-canvas text-ink">
      <title>{c.title}</title>
      <div className="container flex flex-col items-start gap-8 py-section">
        <div data-intro="marker">
          <SectionMarker index="404">{c.marker}</SectionMarker>
        </div>
        <h1 data-intro="heading" className="font-display text-title">
          <Words text={c.heading} />
        </h1>
        <p data-intro="text" className="max-w-170 font-body text-body text-ink-muted">{c.text}</p>
        <div data-intro="actions" className="flex w-full flex-col gap-4 md:w-auto md:flex-row md:flex-wrap">
          <LinkButton href="/" className="w-full justify-between! md:w-auto md:justify-center!">
            {c.home}
          </LinkButton>
          <LinkButton variant="secondary" href="/#work" className="w-full justify-between! md:w-auto md:justify-center!">
            {c.work}
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
