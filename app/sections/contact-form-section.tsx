"use client";

import { Divider } from "../components/Divider";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";
import ContactForm from "./contact-form";

export default function ContactFormSection() {
  const { t } = useLanguage();
  const c = t.contactPage.form;
  return (
    <section id="contact-form" className="bg-canvas text-ink">
      <div className="container">
        <Divider />
        <div className="grid grid-cols-1 gap-8 py-section lg:grid-cols-2 lg:gap-10 xl:gap-20">
          <div className="flex flex-col items-start gap-8">
            <SectionMarker index="03">{c.marker}</SectionMarker>
            <h2 className="font-display text-heading">{c.heading}</h2>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
