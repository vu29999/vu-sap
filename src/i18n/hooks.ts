import { useTranslation } from "react-i18next";
import { initI18next } from "./config";

export function useClientTranslation(
  lng?: string,
  ns = "common",
  options = {},
) {
  const ret = useTranslation(ns, options);
  const { i18n } = ret;

  if (lng && i18n.resolvedLanguage !== lng) {
    i18n.changeLanguage(lng);
  }

  return ret;
}

export async function useServerTranslation(
  lng?: string,
  ns = "common",
  // options = {},
) {
  const i18nextInstance = await initI18next(lng, ns);
  return {
    t: i18nextInstance.getFixedT(lng ?? "en", Array.isArray(ns) ? ns[0] : ns),
    i18n: i18nextInstance,
  };
}

export { useTranslation };
