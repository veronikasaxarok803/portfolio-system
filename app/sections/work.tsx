"use client";

import { useRef } from "react";
import { Words } from "../animations/Words";
import { useReveal } from "../animations/useReveal";
import { Divider } from "../components/Divider";
import { SectionMarker } from "../components/SectionMarker";
import { WorkCard } from "../components/WorkCard";
import { useLanguage } from "../i18n/LanguageProvider";
import type { CaseCard } from "../lib/cases";

/** Секція «Роботи» на головній: картки опублікованих кейсів з Keystatic, кожна веде на сторінку кейсу. */
export default function Work({ cases }: { cases: CaseCard[] }) {
  const { lang, t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  // Картка без обкладинки виглядала б зламаною, тому показуємо кейси, у яких обкладинка є.
  const withCover = cases.filter((item) => item.cover);
  if (withCover.length === 0) return null;

  return (
    <section ref={ref} id="work" className="bg-canvas text-ink">
      <div className="container">
        <div data-reveal="line">
          <Divider />
        </div>
        <div className="flex flex-col gap-8 py-section">
          <div className="flex flex-col gap-8">
            <div data-reveal="text">
              <SectionMarker index="02">{t.work.marker}</SectionMarker>
            </div>
            <h2 data-reveal="heading" className="font-display text-title">
              <Words text={t.work.heading} />
            </h2>
          </div>
          <ul data-reveal="items" className="grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-2">
            {withCover.map((item) => {
              const c = item[lang];
              return (
                <li key={item.slug}>
                  <WorkCard
                    title={c.title}
                    description={c.summary}
                    image={item.cover ?? ""}
                    imageAlt={c.coverAlt}
                    href={`/cases/${item.slug}/`}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
