"use client";

export type LanguageSwitchProps = {
  /** Поточна мова. */
  value: "en" | "uk";
  /** Викликається, коли вибрано іншу мову. */
  onChange: (lang: "en" | "uk") => void;
  /** Підпис групи для скрінрідерів. */
  ariaLabel?: string;
  /** Повні назви мов для скрінрідерів. */
  names?: { en: string; uk: string };
  className?: string;
};

const base =
  "rounded-control px-2 py-2 font-ui text-label outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink";
const inactive = "text-ink-muted hover:text-ink hover:underline";
const active = "text-ink underline decoration-accent decoration-2";

const options = [
  { code: "en", short: "EN" },
  { code: "uk", short: "UA" },
] as const;

/**
 * Перемикач мови EN / UA. Дві кнопки, поточна позначена `aria-pressed` і підкресленням акценту.
 * Стани: default, hover, focus (контур для клавіатури), активна мова.
 */
export function LanguageSwitch({
  value,
  onChange,
  ariaLabel = "Language",
  names = { en: "English", uk: "Ukrainian" },
  className = "",
}: LanguageSwitchProps) {
  return (
    <div role="group" aria-label={ariaLabel} className={`flex items-center gap-2 ${className}`.trim()}>
      {options.map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          aria-pressed={value === option.code}
          aria-label={names[option.code]}
          onClick={() => onChange(option.code)}
          className={`${base} ${value === option.code ? active : inactive}`}
        >
          {option.short}
        </button>
      ))}
    </div>
  );
}
