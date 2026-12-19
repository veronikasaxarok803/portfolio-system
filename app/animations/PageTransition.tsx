"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

/**
 * Плавний перехід між сторінками сайту: стара сторінка тане, нова проявляється на її місці (crossfade).
 *
 * Працює через View Transitions браузера. Next.js проводить переходи за <Link> як transition React,
 * а ключ за адресою робить стару й нову сторінку парою «вихід — вхід», тож React запускає перетікання.
 * Інші оновлення на тій самій сторінці (форма, перемикач мови) переходу не викликають: `default="none"`.
 *
 * Переходи звичайними посиланнями <a> (картки кейсів, LinkButton) завантажують нову сторінку цілком;
 * для них той самий crossfade вмикає правило `@view-transition` в app/sections.css.
 * Тривалість і повага до «зменшити рух» — там само. Адмінка Keystatic має свій layout і цього не отримує.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} enter="auto" exit="auto" default="none">
      {children}
    </ViewTransition>
  );
}
