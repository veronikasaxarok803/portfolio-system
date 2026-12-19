"use client";

import { usePathname } from "next/navigation";
import { Button } from "./Button";

export type PreviewBannerProps = {
  /** Підпис-мітка, наприклад `PREVIEW`. */
  label: string;
  /** Пояснення: що зараз видно (або що сесія превʼю завершилась). */
  text: string;
  /** Текст кнопки виходу, наприклад «Вийти з превʼю». */
  exitLabel: string;
  /** Адреса, куди надсилається форма виходу (POST). */
  action?: string;
};

/**
 * Плашка режиму превʼю над шапкою сайту. Кнопка виходу надсилає форму (POST), щоб превʼю не вимикалось
 * попереднім завантаженням посилання, і повертає на ту саму сторінку.
 */
export function PreviewBanner({ label, text, exitLabel, action = "/api/preview/end/" }: PreviewBannerProps) {
  const pathname = usePathname() ?? "/";

  return (
    <div role="region" aria-label={label} className="border-b border-line bg-surface text-ink">
      <div className="container flex flex-col items-start gap-3 py-3 md:flex-row md:items-center md:justify-between">
        <p className="flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
          <span className="w-fit border border-accent px-2 py-2 font-ui text-label">{label}</span>
          <span className="font-body text-body text-ink-muted">{text}</span>
        </p>
        <form method="post" action={action}>
          <input type="hidden" name="to" value={pathname} />
          <Button type="submit" variant="secondary">
            {exitLabel}
          </Button>
        </form>
      </div>
    </div>
  );
}
