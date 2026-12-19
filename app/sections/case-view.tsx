"use client";

import Image from "next/image";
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

  return (
    <article id="case" className="bg-canvas text-ink">
      <title>{`${c.title} — ${t.casePage.titleSuffix}`}</title>
      <div className="container flex flex-col gap-8 py-section">
        <SectionMarker index="01">{data.draft ? t.casePage.draftMarker : t.casePage.marker}</SectionMarker>
        <h1 className="font-display text-display-sm">{c.title}</h1>
        {c.summary ? <p className="max-w-170 font-body text-body text-ink-muted">{c.summary}</p> : null}
        {cover ? (
          <div className="relative aspect-cover w-full overflow-hidden rounded-card border border-line bg-surface">
            <Image
              src={cover}
              alt={c.coverAlt}
              fill
              priority
              unoptimized={unoptimizedCover}
              sizes="(min-width: 1280px) 1224px, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}
        <div className="case-body max-w-170 font-body text-body">{c.body}</div>
      </div>
    </article>
  );
}
