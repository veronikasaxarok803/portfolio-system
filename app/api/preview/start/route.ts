import { cookies, draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { TOKEN_COOKIE, canEditRepo, isLocalStorage, safePath } from "../../../lib/preview";

// Вхід у превʼю. Сюди веде кнопка превʼю в адмінці Keystatic (previewUrl у keystatic.config.ts).
// Перевіряємо токен з cookie Keystatic: превʼю вмикається тільки тій, хто може редагувати репозиторій.
export async function GET(request: NextRequest) {
  const to = safePath(request.nextUrl.searchParams.get("to"));

  if (!isLocalStorage) {
    const token = (await cookies()).get(TOKEN_COOKIE)?.value;
    if (!token) {
      // Не увійшла в адмінку (або токен застарів): спершу вхід через Keystatic.
      return NextResponse.redirect(new URL("/keystatic", request.url));
    }
    if (!(await canEditRepo(token))) {
      return new NextResponse("Preview is available only to the site editor.", { status: 403 });
    }
  }

  (await draftMode()).enable();
  return NextResponse.redirect(new URL(to, request.url));
}
