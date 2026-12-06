"use client";

import { LanguageSwitch } from "../components/LanguageSwitch";
import { LinkButton } from "../components/LinkButton";
import { Navigation, useIsCurrentPage } from "../components/Navigation";
import { Signature } from "../components/Signature";
import { useLanguage } from "../i18n/LanguageProvider";

export default function Nav() {
  const { lang, setLang, t } = useLanguage();
  const onHome = useIsCurrentPage("/");
  const navItems = [
    { label: t.nav.about, href: "/about" },
    { label: t.nav.services, href: "/#services" },
    { label: t.nav.contact, href: "/contact" },
  ];

  return (
    <header id="nav" className="nav-bar">
      <div className="container flex h-16 items-center justify-between">
        <Signature href="/" current={onHome} />
        <div className="flex items-center gap-4 lg:gap-8">
          <LanguageSwitch
            value={lang}
            onChange={setLang}
            ariaLabel={t.language.label}
            names={{ en: t.language.en, uk: t.language.uk }}
          />
          <Navigation
            items={navItems}
            ariaLabel={t.nav.ariaLabel}
            menuLabel={t.nav.menu}
            action={
              <LinkButton variant="secondary" href="/#contact">
                {t.nav.writeToMe}
              </LinkButton>
            }
          />
        </div>
      </div>
    </header>
  );
}
