"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { dictionaries, type Dict, type Locale } from "./dictionaries";

const STORAGE_KEY = "sarah-os:locale";

type LocaleContextValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  /** The active dictionary — access it directly (`d.apps.about`) for full type safety. */
  d: Dict;
  setLocale: (l: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  /* Restore the visitor's previous choice so it survives a refresh. */
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ar") setLocaleState(saved);
  }, []);

  const dir = locale === "ar" ? "rtl" : "ltr";

  /* Drive <html lang/dir> so Tailwind logical properties and native text
     shaping flip correctly for Arabic. */
  useEffect(() => {
    const el = document.documentElement;
    el.lang = locale;
    el.dir = dir;
  }, [locale, dir]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, dir, d: dictionaries[locale], setLocale }),
    [locale, dir, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider>");
  return ctx;
}

/** Pick the right half of a bilingual content field. */
export function useT() {
  const { locale } = useLocale();
  return useCallback(
    (value: string | { en: string; ar: string }) =>
      typeof value === "string" ? value : value[locale],
    [locale],
  );
}
