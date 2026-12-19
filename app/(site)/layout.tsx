import { inter, spaceGrotesk, ibmPlexMono } from "../fonts";
import "../globals.css";
import "../sections.css";
import { LanguageProvider } from "../i18n/LanguageProvider";
import { PageTransition } from "../animations/PageTransition";
import Nav from "../sections/nav";
import Footer from "../sections/footer";
import PreviewBar from "../sections/preview-bar";
import { getPreviewState } from "../lib/preview";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Поза превʼю тут лише перевірка cookie Draft Mode: сторінки лишаються статичними, плашки немає.
  const preview = await getPreviewState();
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}>
      <body>
        <LanguageProvider>
          {preview.mode === "off" ? null : <PreviewBar expired={preview.mode === "expired"} />}
          <Nav />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
