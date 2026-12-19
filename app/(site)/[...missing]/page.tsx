import { notFound } from "next/navigation";

// Сайт і адмінка Keystatic мають окремі кореневі layout-и, спільного app/layout.tsx немає.
// Ця сторінка ловить невідомі адреси й показує стандартну 404 у шапці й футері сайту, як і раніше.
export default function Missing() {
  notFound();
}
