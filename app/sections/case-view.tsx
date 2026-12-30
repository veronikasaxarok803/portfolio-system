"use client";

import Image from "next/image";
import { useRef } from "react";
import { Words } from "../animations/Words";
import { useIntro } from "../animations/useIntro";
import { useReveal } from "../animations/useReveal";
import { SectionMarker } from "../components/SectionMarker";
import { useLanguage } from "../i18n/LanguageProvider";
import type { CaseData } from "../lib/cases";

type CaseViewProps = {
  data: CaseData;
  /** Адреса обкладинки: з public/ або, у превʼю, з GitHub. */
  cover: string | null;
  /** У превʼю обкладинку не оптимізуємо: оптимізатор Next не має cookie превʼю. */
  unoptimizedCover?: boolean;
};

/** Сторінка кейсу: назва, короткий опис, обкладинка й текст з Keystatic. Мова — з перемикача EN/UA. */
export default function CaseView({ data, cover, unoptimizedCover = false }: CaseViewProps) {
  const { lang, t } = useLanguage();
  const c = data[lang];
  const ref = useRef<HTMLElement>(null);
  useIntro(ref);
  useReveal(ref);

  return (
    <article ref={ref} id="case" className="bg-canvas text-ink">
      <title>{`${c.title} — ${t.casePage.titleSuffix}`}</title>
      {/* Від 1280: ліворуч опис (лишається на екрані під час читання), праворуч обкладинка й текст. */}
      <div className="container flex flex-col gap-8 py-section xl:grid xl:grid-cols-5">
        <div data-intro="marker" className="xl:col-span-5">
          <SectionMarker index="01">{data.draft ? t.casePage.draftMarker : t.casePage.marker}</SectionMarker>
        </div>
        <h1 data-intro="heading" className="font-display text-heading md:text-display-sm xl:col-span-5">
          <Words text={c.title} />
        </h1>
        {c.summary ? <p data-intro="text" className="max-w-170 font-body text-body text-ink-muted xl:sticky xl:top-8 xl:col-span-2 xl:row-span-2 xl:self-start">{c.summary}</p> : null}
        {cover ? (
          <div data-intro="photo" className="relative aspect-cover w-full overflow-hidden rounded-card border border-line bg-surface xl:col-span-3 xl:col-start-3">
            <Image
              src={cover}
              alt={c.coverAlt}
              fill
              priority
              unoptimized={unoptimizedCover}
              sizes="(min-width: 1280px) 722px, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}
        <div data-reveal="items" lang={c.bodyLang} className="case-body max-w-170 font-body text-body xl:col-span-3 xl:col-start-3">{c.body}</div>
      </div>
    </article>
  );
}
