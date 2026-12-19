import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { safePath } from "../../../lib/preview";

// Вихід із превʼю: кнопка «Вийти з превʼю» на плашці надсилає сюди форму.
// Тільки POST: GET-посилання браузер чи Next можуть відкрити заздалегідь і вимкнути превʼю без кліку.
export async function POST(request: NextRequest) {
  const form = await request.formData();
  const to = safePath(form.get("to"));
  (await draftMode()).disable();
  return NextResponse.redirect(new URL(to, request.url), 303);
}
