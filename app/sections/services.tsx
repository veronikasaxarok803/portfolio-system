"use client";

import { useRef } from "react";
import { Words } from "../animations/Words";
import { useReveal } from "../animations/useReveal";
import { Card } from "../components/Card";
import { Divider } from "../components/Divider";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function Services() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} id="services" className="bg-canvas text-ink">
      <div className="container">
        <div data-reveal="line">
          <Divider />
        </div>
        <div className="flex flex-col gap-8 py-section">
          <div className="flex flex-col gap-8">
            <div data-reveal="text">
              <SectionMarker index="04">{t.services.marker}</SectionMarker>
            </div>
            <h2 data-reveal="heading" className="font-display text-title">
              <Words text={t.services.heading} />
            </h2>
          </div>
          <ol data-reveal="items" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {t.services.items.map((item, index) => (
              <li key={index}>
                <Card index={String(index + 1).padStart(2, "0")} title={item.title}>
                  {item.text}
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
