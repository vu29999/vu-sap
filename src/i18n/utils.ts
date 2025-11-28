export const supportedLanguages = ["ko", "en"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export const defaultLanguage: SupportedLanguage = "ko";

export const languageNames: Record<SupportedLanguage, string> = {
  ko: "한국어",
  en: "English",
};

export const languageFlags: Record<SupportedLanguage, string> = {
  ko: "🇰🇷",
  en: "🇺🇸",
};

export function isValidLanguage(lang: string): lang is SupportedLanguage {
  return supportedLanguages.includes(lang as SupportedLanguage);
}

export function getValidLanguage(lang?: string): SupportedLanguage {
  if (lang && isValidLanguage(lang)) {
    return lang;
  }
  return defaultLanguage;
}
