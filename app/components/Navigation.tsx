"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Button } from "./Button";

export type NavigationItem = {
  label: string;
  href: string;
};

export type NavigationProps = {
  /** Пункти меню в порядку показу. Пункт з адресою сторінки (`/about`) стає активним на цій сторінці; адреси з якорем (`/#services`) активними не бувають. */
  items: NavigationItem[];
  /** Підпис навігації для скрінрідерів. */
  ariaLabel?: string;
  /** Текст кнопки, в яку меню згортається на вузькому екрані. */
  menuLabel?: string;
  /** Необов'язкова дія в кінці меню, наприклад кнопка-посилання «Write to me». */
  action?: ReactNode;
  className?: string;
};

function normalize(path: string) {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/** Чи веде `href` на поточну сторінку. Адреси з якорем (`/#services`) — це розділ, а не сторінка. */
export function isCurrentPage(pathname: string | null, href: string) {
  if (!pathname || href.includes("#")) return false;
  return normalize(pathname) === normalize(href);
}

/** Для елементів шапки поза списком (наприклад, підпис-лого), яким теж потрібен `aria-current`. */
export function useIsCurrentPage(href: string) {
  return isCurrentPage(usePathname(), href);
}

// Поле натискання не менше 44×44 px: на вузьких екранах пункт має відступи 16 px, від lg — компактні.
const itemBase =
  "block rounded-control px-4 py-4 font-ui text-label outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink lg:px-3 lg:py-2";
const itemDefault = "text-ink-muted hover:text-ink hover:underline";
const itemActive = "text-ink underline decoration-accent decoration-2";

/**
 * Навігація сайту. Від 1024px (`lg`) пункти стоять у ряд, на вужчих екранах (375 і 768) згортаються в кнопку-розкриття
 * (disclosure): `aria-expanded`, `aria-controls`, закрите меню приховане повністю. Відкрите меню лежить поверх контенту
 * й закривається клавішею Escape (фокус повертається на кнопку), кліком поза меню, натисканням будь-якого пункту
 * або зміною адреси. Поточна сторінка визначається через `usePathname`.
 * Стани пункту: default, hover, focus (контур для клавіатури), активний.
 */
export function Navigation({
  items,
  ariaLabel = "Main",
  menuLabel = "Menu",
  action,
  className = "",
}: NavigationProps) {
  const pathname = usePathname();
  // Запам'ятовуємо адресу, на якій меню відкрили: після переходу адреса інша, і меню вважається закритим.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt !== null && openedAt === pathname;
  const menuId = useId();
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenedAt(null);
        // Повертаємо фокус на кнопку меню, щоб він не загубився після закриття.
        rootRef.current?.querySelector("button")?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpenedAt(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <nav ref={rootRef} aria-label={ariaLabel} className={`relative ${className}`.trim()}>
      <div className="lg:hidden">
        <Button
          variant="secondary"
          size="lg"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpenedAt(open ? null : pathname)}
          className="group gap-3"
        >
          <span>{menuLabel}</span>
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 fill-none stroke-current" strokeWidth="2">
            <path className="group-aria-expanded:hidden" d="M1 3h14M1 8h14M1 13h14" />
            <path className="hidden group-aria-expanded:inline" d="M2 2l12 12M14 2L2 14" />
          </svg>
        </Button>
      </div>

      {/* На вузькому екрані це панель поверх контенту (absolute), на широкому обгортка зникає (contents).
          Закрите меню має display: none (клас hidden): Tab не заходить у його пункти, а сам список лишається в коді. */}
      <div
        id={menuId}
        className={`${open ? "absolute right-0 top-full z-10 mt-2 border border-line bg-canvas p-4" : "hidden"} lg:contents`}
      >
        <ul
          className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-8"
          onClick={(event) => {
            // Будь-яке посилання в меню, зокрема пункт поточної сторінки, закриває меню.
            if ((event.target as HTMLElement).closest("a")) setOpenedAt(null);
          }}
        >
          {items.map((item) => {
            const isActive = isCurrentPage(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`${itemBase} ${isActive ? itemActive : itemDefault}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          {action && <li>{action}</li>}
        </ul>
      </div>
    </nav>
  );
}
