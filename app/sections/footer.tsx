"use client";

import Link from "next/link";
import { Signature } from "../components/Signature";
import { useLanguage } from "../i18n/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer id="footer" className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <Signature href="/" />
            <span className="footer-copy font-ui text-label">{t.footer.copy}</span>
          </div>
          <nav aria-label={t.footer.navLabel} className="flex gap-6">
            {[
              { label: t.nav.about, href: "/about" },
              { label: t.nav.contact, href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-6 items-center font-ui text-label text-ink underline outline-offset-2 hover:text-ink-muted focus-visible:outline-2 focus-visible:outline-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="font-ui text-label text-ink-muted">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
