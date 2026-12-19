"use client";

import { useRef } from "react";
import { Words } from "../animations/Words";
import { useReveal } from "../animations/useReveal";
import { Divider } from "../components/Divider";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";
import ContactForm from "./contact-form";

export default function ContactFormSection() {
  const { t } = useLanguage();
  const c = t.contactPage.form;
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} id="contact-form" className="bg-canvas text-ink">
      <div className="container">
        <div data-reveal="line">
          <Divider />
        </div>
        <div className="grid grid-cols-1 gap-8 py-section lg:grid-cols-2 lg:gap-10 xl:gap-20">
          <div className="flex flex-col items-start gap-8">
            <div data-reveal="text">
              <SectionMarker index="03">{c.marker}</SectionMarker>
            </div>
            <h2 data-reveal="heading" className="font-display text-heading">
              <Words text={c.heading} />
            </h2>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
