import type { ReactNode } from "react";

export type SectionMarkerProps = {
  /** Номер розділу, наприклад `01`. */
  index: string;
  /** Назва розділу капсом. */
  children: ReactNode;
  /** Фон під позначкою: `onAccent` — на акцентній заливці, рамка номера стає `ink`. */
  tone?: "default" | "onAccent";
  className?: string;
};

/** Позначка розділу: номер в акцентній рамці й назва поруч. */
export function SectionMarker({ index, children, tone = "default", className = "" }: SectionMarkerProps) {
  return (
    <div className={`flex items-center gap-3 font-ui text-label text-ink ${className}`.trim()}>
      <span className={`border px-2 py-2 ${tone === "onAccent" ? "border-ink" : "border-accent"}`}>{index}</span>
      <span>{children}</span>
    </div>
  );
}
