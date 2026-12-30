"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { dictionaries, type Dictionary, type Language } from "./dictionary";

const STORAGE_KEY = "lang";

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: dictionaries.en,
});

// Вибір мови лежить у localStorage; підписники отримують сигнал, коли він змінюється.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot(): Language {
  return window.localStorage.getItem(STORAGE_KEY) === "uk" ? "uk" : "en";
}

// Сервер і перший показ у браузері завжди англійські, тому гідратація збігається.
function getServerSnapshot(): Language {
  return "en";
}

/** Мова сайту. Перемикач змінює `<html lang>` і заголовок вкладки (свій на кожній сторінці), вибір пам'ятається в браузері. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const pathname = usePathname();
  const page = (pathname ?? "/").replace(/\/+$/, "");
  const d = dictionaries[lang];
  const title = page === "/about" ? d.titleAbout : page === "/contact" ? d.titleContact : page === "" ? d.title : null;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    listeners.forEach((listener) => listener());
  }, []);

  const value = useMemo(() => ({ lang, setLang, t: dictionaries[lang] }), [lang, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      {/* Сторінка кейсу й сторінка 404 ставлять свій заголовок вкладки, тому тут його не дублюємо. */}
      {title ? <title>{title}</title> : null}
      {children}
    </LanguageContext.Provider>
  );
}

/** Поточна мова, її перемикач і словник текстів. */
export function useLanguage() {
  return useContext(LanguageContext);
}
