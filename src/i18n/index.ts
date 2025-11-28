export { initI18next, getOptions } from "./config";
export {
  useClientTranslation,
  useServerTranslation,
  useTranslation,
} from "./hooks";
export {
  supportedLanguages,
  defaultLanguage,
  languageNames,
  languageFlags,
  isValidLanguage,
  getValidLanguage,
  type SupportedLanguage,
} from "./utils";

// Re-export types from i18next for convenience
export type { TFunction } from "i18next";
