"use client";

import { Fragment } from "react";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";
import ContactForm from "./contact-form";

function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <Fragment key={line}>
          {index > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </>
  );
}

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="contact">
      <div className="container contact-grid">
        <div>
          <SectionMarker index="04" tone="onAccent">
            {t.contact.marker}
          </SectionMarker>
          <h2 className="contact-title font-display text-title">
            <Lines lines={t.contact.headingLines} />
          </h2>
          <p className="contact-lead font-body text-body">
            <Lines lines={t.contact.leadLines} />
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
