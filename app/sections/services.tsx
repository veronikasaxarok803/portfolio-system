"use client";

import { Card } from "../components/Card";
import { Divider } from "../components/Divider";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";

export default function Services() {
  const { t } = useLanguage();
  return (
    <section id="services" className="bg-canvas text-ink">
      <div className="container">
        <Divider />
        <div className="flex flex-col gap-8 py-section">
          <div className="flex flex-col gap-8">
            <SectionMarker index="03">{t.services.marker}</SectionMarker>
            <h2 className="font-display text-title">{t.services.heading}</h2>
          </div>
          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-3">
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
