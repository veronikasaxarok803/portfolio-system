import Markdoc, { type Config, type Node } from "@markdoc/markdoc";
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
  /** Мова тексту: якщо українського ще немає, показуємо англійський, як і для назви та опису. */
  bodyLang: "en" | "uk";
};

export type CaseData = {
  slug: string;
  draft: boolean;
  cover: string | null;
  en: CaseLanguageContent;
  uk: CaseLanguageContent;
};

/** Чи складається абзац лише з жирного тексту: так у кейсах записано підзаголовки розділів. */
function isSubheading(node: Node): boolean {
  const inline = node.children.length === 1 && node.children[0].type === "inline" ? node.children[0].children : node.children;
  return inline.length === 1 && inline[0].type === "strong";
}

// Абзаци-підзаголовки отримують клас, щоб мати більший відступ зверху (app/sections.css).
const markdocConfig: Config = {
  nodes: {
    paragraph: {
      ...Markdoc.nodes.paragraph,
      transform(node, config) {
        const attributes = isSubheading(node) ? { class: "case-subheading" } : {};
        return new Markdoc.Tag("p", attributes, node.transformChildren(config));
      },
    },
  },
};

// Keystatic тягне власну копію @markdoc/markdoc, тож типи вузла формально різні, хоча формат той самий.
function render(node: unknown): ReactNode {
  return Markdoc.renderers.react(Markdoc.transform(node as Node, markdocConfig), React);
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

  const hasUk = entry.contentUk.node.children.length > 0;
  const data: CaseData = {
    slug,
    draft: entry.draft,
    cover: entry.cover,
    en: {
      title: entry.title,
      summary: entry.summary,
      coverAlt: entry.coverAlt,
      body: render(entry.content.node),
      bodyLang: "en",
    },
    uk: {
      title: entry.titleUk || entry.title,
      summary: entry.summaryUk || entry.summary,
      coverAlt: entry.coverAltUk || entry.coverAlt,
      body: render(hasUk ? entry.contentUk.node : entry.content.node),
      bodyLang: hasUk ? "uk" : "en",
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
