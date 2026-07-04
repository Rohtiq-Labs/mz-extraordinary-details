export type Locale = "en" | "ur";

export type Direction = "ltr" | "rtl";

export interface LocaleConfig {
  locale: Locale;
  direction: Direction;
  label: string;
}

export const LOCALE_CONFIG: Record<Locale, LocaleConfig> = {
  en: { locale: "en", direction: "ltr", label: "English" },
  ur: { locale: "ur", direction: "rtl", label: "اردو" },
};

export interface ServiceItem {
  id: string;
  icon: string;
  titleKey: string;
  descriptionKey: string;
}

export interface NavLink {
  href: string;
  labelKey: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  ariaLabelKey: string;
}
