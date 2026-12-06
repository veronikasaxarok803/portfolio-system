"use client";

import { Card } from "../components/Card";
import { Divider } from "../components/Divider";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function AboutProcess() {
  const { t } = useLanguage();
  const c = t.aboutPage.process;
  return (
    <section id="about-process" className="bg-canvas text-ink">
      <div className="container">
        <Divider />
        <div className="flex flex-col gap-8 py-section">
          <SectionMarker index="03">{c.marker}</SectionMarker>
          <h2 className="font-display text-title">{c.heading}</h2>
          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-2">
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
