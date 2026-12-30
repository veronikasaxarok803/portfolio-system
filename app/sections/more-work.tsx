"use client";

import { useRef } from "react";
import { Words } from "../animations/Words";
import { useReveal } from "../animations/useReveal";
import { Divider } from "../components/Divider";
import { SectionMarker } from "../components/SectionMarker";
import { WorkCard } from "../components/WorkCard";
import { useLanguage } from "../i18n/LanguageProvider";
import type { CaseCard } from "../lib/cases";

/** Блок «Інші роботи» внизу сторінки кейсу: картки решти опублікованих кейсів. */
export default function MoreWork({ cases }: { cases: CaseCard[] }) {
  const { lang, t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  // Як і на головній, картку без обкладинки не показуємо.
  const withCover = cases.filter((item) => item.cover);
  if (withCover.length === 0) return null;

  return (
    <section ref={ref} id="more-work" className="bg-canvas text-ink">
      <div className="container">
        <div data-reveal="line">
          <Divider />
        </div>
        <div className="flex flex-col gap-8 py-section">
          <div data-reveal="text">
            <SectionMarker index="02">{t.moreWork.marker}</SectionMarker>
          </div>
          <h2 data-reveal="heading" className="font-display text-heading">
            <Words text={t.moreWork.heading} />
          </h2>
          <ul data-reveal="items" className="grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-3">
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
