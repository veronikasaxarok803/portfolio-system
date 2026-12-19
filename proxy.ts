import { NextResponse, type NextRequest } from "next/server";

// У next.config.ts увімкнено trailingSlash (для Storybook) і skipTrailingSlashRedirect:
// завершальний слеш додаємо тут самі, бо адмінці Keystatic він заважає.
// Keystatic читає адресу /keystatic/setup/ як зайвий порожній сегмент і показує «Not found»,
// тому /keystatic і /api/keystatic лишаються без слеша, а решта сторінок отримує його, як і раніше.
export function proxy(request: NextRequest) {
  const url = new URL(request.url);
  const { pathname } = url;

  if (pathname.startsWith("/keystatic") || pathname.startsWith("/api/keystatic")) {
    if (pathname.length > 1 && pathname.endsWith("/")) {
      url.pathname = pathname.replace(/\/+$/, "");
      return NextResponse.redirect(url, 308);
    }
    return NextResponse.next();
  }

  // Файли (з розширенням) не чіпаємо, як і вбудований редирект Next.
  if (!pathname.endsWith("/") && !/\.[^/]+$/.test(pathname)) {
    url.pathname = `${pathname}/`;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/).*)"],
};
