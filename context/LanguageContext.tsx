"use client";

import { createContext, useContext, useState, useCallback, useMemo } from "react";
import type { ReactNode } from "react";

import type { Locale, Direction } from "@/lib/types";
import { LOCALE_CONFIG } from "@/lib/types";
import { t } from "@/data/dictionary";

interface LanguageContextValue {
  locale: Locale;
  direction: Direction;
  translate: (key: string) => string;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

interface LanguageProviderProps {
  children: ReactNode;
  defaultLocale?: Locale;
}

export const LanguageProvider = ({
  children,
  defaultLocale = "en",
}: LanguageProviderProps): ReactNode => {
  const [locale, setLocale] = useState<Locale>(defaultLocale);

  const toggleLocale = useCallback((): void => {
    setLocale((prev) => (prev === "en" ? "ur" : "en"));
  }, []);

  const translate = useCallback(
    (key: string): string => t(locale, key),
    [locale]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      direction: LOCALE_CONFIG[locale].direction,
      translate,
      toggleLocale,
    }),
    [locale, translate, toggleLocale]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
