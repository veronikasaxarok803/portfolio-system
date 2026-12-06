import Link from "next/link";

export type SignatureProps = {
  /** Літери підпису. */
  text?: string;
  /** Куди веде підпис, зазвичай на головну сторінку. */
  href?: string;
  /** Підпис веде на поточну сторінку: отримує `aria-current="page"`. */
  current?: boolean;
  className?: string;
};

/** Підпис-лого: літери й акцентний курсор. Стани: default, focus (контур для клавіатури). */
export function Signature({ text = "vh", href = "#top", current = false, className = "" }: SignatureProps) {
  return (
    <Link
      href={href}
      aria-label={text}
      aria-current={current ? "page" : undefined}
      className={`inline-flex items-center gap-2 text-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-ink ${className}`.trim()}
    >
      <span className="font-ui text-logo">{text}</span>
      <span aria-hidden="true" className="h-6 w-2 bg-accent" />
    </Link>
  );
}
