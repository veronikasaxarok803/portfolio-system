"use client";

import { useRef } from "react";
import { Words } from "../animations/Words";
import { useReveal } from "../animations/useReveal";
import { Card } from "../components/Card";
import { Divider } from "../components/Divider";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function AboutProcess() {
  const { t } = useLanguage();
  const c = t.aboutPage.process;
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} id="about-process" className="bg-canvas text-ink">
      <div className="container">
        <div data-reveal="line">
          <Divider />
        </div>
        <div className="flex flex-col gap-8 py-section">
          <div data-reveal="text">
            <SectionMarker index="03">{c.marker}</SectionMarker>
          </div>
          <h2 data-reveal="heading" className="font-display text-title">
            <Words text={c.heading} />
          </h2>
          <ol data-reveal="items" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {c.items.map((item, index) => (
              <li key={item.title}>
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
