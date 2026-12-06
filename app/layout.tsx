import type { Metadata } from "next";
import { inter, spaceGrotesk, ibmPlexMono } from "./fonts";
import "./globals.css";
import "./sections.css";
import { LanguageProvider } from "./i18n/LanguageProvider";
import Nav from "./sections/nav";
import Footer from "./sections/footer";

export const metadata: Metadata = {
  title: "Veronika Haran — UI/UX Designer",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}>
      <body>
        <LanguageProvider>
          <Nav />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
