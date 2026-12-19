import type { Metadata } from "next";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = {
  title: "Keystatic",
};

// Окремий кореневий layout адмінки: без шапки, футера, шрифтів і стилів сайту.
// Сайт має свій кореневий layout в app/(site)/layout.tsx.
export default function KeystaticLayout() {
  return (
    <html lang="uk">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}
