"use client";

import Link from "next/link";
import { Fragment, useRef } from "react";
import { Words } from "../animations/Words";
import { useReveal } from "../animations/useReveal";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";
import ContactForm from "./contact-form";

/** Рядки з переносами; `words` ділить їх на слова для появи по словах. */
function Lines({ lines, words = false }: { lines: string[]; words?: boolean }) {
  return (
    <>
      {lines.map((line, index) => (
        <Fragment key={line}>
          {index > 0 && <br />}
          {words ? <Words text={line} /> : line}
        </Fragment>
      ))}
    </>
  );
}

export default function Contact() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} id="contact" className="contact">
      <div className="container contact-grid">
        <div>
          <div data-reveal="text">
            <SectionMarker index="05" tone="onAccent">
              {t.contact.marker}
            </SectionMarker>
          </div>
          <h2 data-reveal="heading" className="contact-title font-display text-title">
            <Lines lines={t.contact.headingLines} words />
          </h2>
          <p data-reveal="text" className="contact-lead font-body text-body">
            <Lines lines={t.contact.leadLines} />
          </p>
        </div>
        <div className="flex flex-col gap-6">
          <ContactForm />
          <p data-reveal="text" className="font-body text-body">
            {t.contact.otherBefore}
            <Link
              href="/contact"
              className="underline outline-offset-2 hover:text-canvas focus-visible:outline-2 focus-visible:outline-ink"
            >
              {t.contact.otherLink}
            </Link>
            {t.contact.otherAfter}
          </p>
        </div>
      </div>
    </section>
  );
}
