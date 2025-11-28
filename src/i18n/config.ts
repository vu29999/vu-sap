import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import resourcesToBackend from "i18next-resources-to-backend";

const getOptions = (lng = "en", ns = "common") => {
  return {
    // debug: true,
    supportedLngs: ["ko", "en"],
    fallbackLng: "en",
    lng,
    fallbackNS: "common",
    defaultNS: "common",
    ns,
    interpolation: {
      escapeValue: false,
    },
  };
};

const initI18next = async (lng?: string, ns?: string) => {
  const i18nInstance = i18next.createInstance();
  await i18nInstance
    .use(initReactI18next)
    .use(LanguageDetector)
    .use(
      resourcesToBackend(
        (language: string) => import(`./translations/${language}.json`),
      ),
    )
    .init(getOptions(lng, ns));
  return i18nInstance;
};

export { initI18next, getOptions };
