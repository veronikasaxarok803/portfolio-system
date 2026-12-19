import { cookies, draftMode } from "next/headers";
import config from "@/keystatic.config";

// Превʼю чернеток. Режим превʼю — це Draft Mode Next.js (cookie __prerender_bypass).
// Чернетки й незадеплоєні зміни читаються прямо з гілки main на GitHub токеном,
// який Keystatic кладе в cookie після входу в адмінку. Окремого токена немає.

export const REPO = "veronikasaxarok803/portfolio-system";
export const BRANCH = "main";
export const TOKEN_COOKIE = "keystatic-gh-access-token";

/** Адмінка працює з локальними файлами (`npm run dev`): тоді превʼю читає їх, токен не потрібен. */
export const isLocalStorage = config.storage.kind === "local";

export type PreviewState =
  /** Звичайний показ: тільки опубліковані кейси з файлів збірки. */
  | { mode: "off" }
  /** Превʼю увімкнено, але токена вже немає (вийшла з адмінки або минуло 8 годин). */
  | { mode: "expired" }
  /** Превʼю з локальних файлів (dev). */
  | { mode: "local" }
  /** Превʼю з GitHub. */
  | { mode: "github"; token: string };

/** Стан превʼю для поточного запиту. Cookie читаємо лише в режимі превʼю, щоб звичайні сторінки лишались статичними. */
export async function getPreviewState(): Promise<PreviewState> {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return { mode: "off" };
  if (isLocalStorage) return { mode: "local" };
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  return token ? { mode: "github", token } : { mode: "expired" };
}

/** Чи має токен право запису в репозиторій, тобто чи це власниця сайту, а не будь-хто з акаунтом GitHub. */
export async function canEditRepo(token: string): Promise<boolean> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
      cache: "no-store",
    });
    if (!res.ok) return false;
    const repo = (await res.json()) as { permissions?: { push?: boolean } };
    return repo.permissions?.push === true;
  } catch {
    return false;
  }
}

/** Адреса для переходу після входу чи виходу: тільки шлях цього ж сайту, щоб посилання не вело на чужий домен. */
export function safePath(value: unknown, fallback = "/"): string {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return fallback;
  return value;
}
