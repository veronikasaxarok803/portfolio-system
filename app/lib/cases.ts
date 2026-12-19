import Markdoc, { type Node } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import React, { type ReactNode } from "react";
import config from "@/keystatic.config";
import { BRANCH, REPO, getPreviewState, type PreviewState } from "./preview";

// Кейси з Keystatic. Звичайний показ читає файли з content/cases, які потрапили в збірку;
// режим превʼю читає main на GitHub, тому зміни видно ще до нового деплою.

const localReader = createReader(process.cwd(), config);

function readerFor(preview: PreviewState) {
  if (preview.mode === "github") {
    return createGitHubReader(config, { repo: REPO, ref: BRANCH, token: preview.token });
  }
  return localReader;
}

const SLUG = /^[a-z0-9][a-z0-9-]*$/;

export type CaseLanguageContent = {
  title: string;
  summary: string;
  coverAlt: string;
  body: ReactNode;
};

export type CaseData = {
  slug: string;
  draft: boolean;
  cover: string | null;
  en: CaseLanguageContent;
  uk: CaseLanguageContent;
};

// Keystatic тягне власну копію @markdoc/markdoc, тож типи вузла формально різні, хоча формат той самий.
function render(node: unknown): ReactNode {
  return Markdoc.renderers.react(Markdoc.transform(node as Node), React);
}

/** Адреси опублікованих кейсів (без чернеток) — лише вони збираються як статичні сторінки. */
export async function getPublishedSlugs(): Promise<string[]> {
  const all = await localReader.collections.cases.all();
  return all.filter(({ entry }) => !entry.draft).map(({ slug }) => slug);
}

/**
 * Кейс за адресою. Чернетку повертає тільки в режимі превʼю з дійсним токеном (або з локальних файлів у dev).
 * Повертає `null`, якщо кейсу немає або це чернетка поза превʼю.
 */
export async function getCase(slug: string): Promise<{ data: CaseData; preview: PreviewState } | null> {
  if (!SLUG.test(slug)) return null;
  const preview = await getPreviewState();
  const canSeeDrafts = preview.mode === "github" || preview.mode === "local";

  const entry = await readerFor(preview).collections.cases.read(slug, { resolveLinkedFiles: true });
  if (!entry) return null;
  if (entry.draft && !canSeeDrafts) return null;

  const data: CaseData = {
    slug,
    draft: entry.draft,
    cover: entry.cover,
    en: {
      title: entry.title,
      summary: entry.summary,
      coverAlt: entry.coverAlt,
      body: render(entry.content.node),
    },
    uk: {
      title: entry.titleUk || entry.title,
      summary: entry.summaryUk || entry.summary,
      coverAlt: entry.coverAltUk || entry.coverAlt,
      body: render(entry.contentUk.node),
    },
  };
  return { data, preview };
}

export type CaseCard = {
  slug: string;
  cover: string | null;
  en: { title: string; summary: string; coverAlt: string };
  uk: { title: string; summary: string; coverAlt: string };
};

/** Опубліковані кейси для карток на головній, у порядку назв. Чернетки сюди не потрапляють ніколи. */
export async function getPublishedCases(): Promise<CaseCard[]> {
  const all = await localReader.collections.cases.all();
  return all
    .filter(({ entry }) => !entry.draft)
    .map(({ slug, entry }) => ({
      slug,
      cover: entry.cover,
      en: { title: entry.title, summary: entry.summary, coverAlt: entry.coverAlt },
      uk: {
        title: entry.titleUk || entry.title,
        summary: entry.summaryUk || entry.summary,
        coverAlt: entry.coverAltUk || entry.coverAlt,
      },
    }))
    .sort((a, b) => a.en.title.localeCompare(b.en.title));
}
