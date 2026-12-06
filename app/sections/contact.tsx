"use client";

import Link from "next/link";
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
        <div className="flex flex-col gap-6">
          <ContactForm />
          <p className="font-body text-body">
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
