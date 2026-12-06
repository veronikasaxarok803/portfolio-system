import type { ReactNode } from "react";

export type CardProps = {
  /** Номер або мітка над назвою, наприклад `01`. */
  index?: string;
  /** Назва картки. */
  title: string;
  /** Текст картки. */
  children: ReactNode;
  className?: string;
};

/**
 * Картка з текстом: мітка, назва, опис на `surface` з рамкою `line`. Не інтерактивна.
 * Заповнює всю висоту батьківської комірки, тож картки в ряду мають однакову висоту.
 */
export function Card({ index, title, children, className = "" }: CardProps) {
  return (
    <article className={`flex h-full flex-col gap-4 rounded-card border border-line bg-surface p-6 ${className}`.trim()}>
      {index && <span className="font-ui text-label text-ink-muted">{index}</span>}
      <h3 className="font-display text-subheading text-ink">{title}</h3>
      <p className="font-body text-body text-ink-muted">{children}</p>
    </article>
  );
}
