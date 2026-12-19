"use client";

import { PreviewBanner } from "../components/PreviewBanner";
import { useLanguage } from "../i18n/LanguageProvider";

/** Плашка превʼю з текстами поточної мови. Layout показує її лише в режимі превʼю. */
export default function PreviewBar({ expired = false }: { expired?: boolean }) {
  const { t } = useLanguage();
  const p = t.preview;
  return <PreviewBanner label={p.label} text={expired ? p.expired : p.text} exitLabel={p.exit} />;
}
