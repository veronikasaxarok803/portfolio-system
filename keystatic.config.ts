import { collection, config, fields } from "@keystatic/core";

// Режим зберігання:
// - живий сайт (production-збірка) — GitHub: збереження з адмінки одразу комітяться в main;
// - локальний `npm run dev` — локальні файли;
// - `NEXT_PUBLIC_KEYSTATIC_GITHUB=1 npm run dev` — GitHub і локально
//   (потрібно один раз, щоб створити GitHub App з екрана налаштування Keystatic).
// Конфіг читається і в браузері, тому змінна має префікс NEXT_PUBLIC_.
const useGitHub =
  process.env.NODE_ENV === "production" ||
  process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGitHub
    ? {
        kind: "github",
        repo: { owner: "veronikasaxarok803", name: "portfolio-system" },
      }
    : { kind: "local" },
  ui: {
    brand: { name: "Portfolio" },
  },
  collections: {
    cases: collection({
      label: "Кейси",
      slugField: "title",
      path: "content/cases/*",
      format: { contentField: "content" },
      entryLayout: "content",
      schema: {
        title: fields.slug({
          name: { label: "Назва (EN)" },
          slug: { label: "Адреса (slug)" },
        }),
        titleUk: fields.text({ label: "Назва (UA)" }),
        summary: fields.text({ label: "Короткий опис (EN)", multiline: true }),
        summaryUk: fields.text({
          label: "Короткий опис (UA)",
          multiline: true,
        }),
        cover: fields.image({
          label: "Обкладинка (4:3)",
          directory: "public/images/cases",
          publicPath: "/images/cases/",
        }),
        coverAlt: fields.text({ label: "Опис обкладинки (alt, EN)" }),
        coverAltUk: fields.text({ label: "Опис обкладинки (alt, UA)" }),
        content: fields.markdoc({ label: "Текст кейсу (EN)" }),
        contentUk: fields.markdoc({ label: "Текст кейсу (UA)" }),
      },
    }),
  },
});
