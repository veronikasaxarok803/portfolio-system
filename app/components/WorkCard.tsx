import Image, { type StaticImageData } from "next/image";

export type WorkCardProps = {
  /** Назва роботи. Це заголовок картки й основа назви посилання для скрінрідерів. */
  title: string;
  /** Короткий опис в одне-два речення. */
  description: string;
  /** Обкладинка: імпорт з теки `assets` (`import cover from "@/assets/cover.png"`) або шлях з `public`, як у кейсів Keystatic (`/images/cases/…`). */
  image: StaticImageData | string;
  /** Опис обкладинки для скрінрідерів. Порожній рядок, якщо картинка суто декоративна. */
  imageAlt?: string;
  /** Адреса сторінки роботи: уся картка є посиланням. */
  href: string;
  className?: string;
};

/**
 * Картка роботи: обкладинка, назва, короткий опис. Уся картка клікабельна.
 * Стани: default, hover і focus (межа обкладинки, легке збільшення фото, підкреслення назви; у focus ще контур),
 * натискання (картка трохи стискається). Переходи 200–300 мс, без GSAP.
 */
export function WorkCard({ title, description, image, imageAlt = "", href, className = "" }: WorkCardProps) {
  return (
    <a
      href={href}
      className={`group flex flex-col gap-4 rounded-card outline-offset-2 transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-ink motion-safe:active:scale-99 ${className}`.trim()}
    >
      <div className="relative aspect-cover w-full overflow-hidden rounded-card border border-line bg-surface transition-colors duration-200 ease-out group-hover:border-ink group-focus-visible:border-ink">
        {/* Окремий шар для збільшення при наведенні: сама картинка лишається вільною для руху за скролом. */}
        <div className="absolute inset-0 transition-transform duration-300 ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105">
          <Image src={image} alt={imageAlt} fill sizes="(min-width: 1200px) 596px, 100vw" className="object-cover" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-subheading text-ink underline decoration-transparent transition-colors duration-200 ease-out group-hover:decoration-ink group-focus-visible:decoration-ink">
          {title}
        </h3>
        <p className="font-body text-body text-ink-muted">{description}</p>
      </div>
    </a>
  );
}
