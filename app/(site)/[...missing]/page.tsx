import { notFound } from "next/navigation";

// Сайт і адмінка Keystatic мають окремі кореневі layout-и, спільного app/layout.tsx немає.
// Ця сторінка ловить невідомі адреси й показує сторінку 404 (app/(site)/not-found.tsx) у шапці й футері сайту.
export default function Missing() {
  notFound();
}
