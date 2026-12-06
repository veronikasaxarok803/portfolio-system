"use client";

import { Signature } from "../components/Signature";
import { useLanguage } from "../i18n/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <Signature href="/#hero" />
            <span className="footer-copy font-ui text-label">{t.footer.copy}</span>
          </div>
          <p className="font-ui text-label text-ink-muted">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
