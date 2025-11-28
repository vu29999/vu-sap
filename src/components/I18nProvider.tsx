"use client";

import { useEffect, useState } from "react";
import { I18nextProvider } from "react-i18next";
import { initI18next } from "../i18n/config";
import type { i18n } from "i18next";

interface I18nProviderProps {
  children: React.ReactNode;
  locale?: string;
}

export default function I18nProvider({
  children,
  locale = "en",
}: I18nProviderProps) {
  const [i18nInstance, setI18nInstance] = useState<i18n | null>(null);

  useEffect(() => {
    const initializeI18n = async () => {
      // Check for saved language preference
      const savedLanguage =
        typeof window !== "undefined"
          ? localStorage.getItem("language") || locale
          : locale;

      const instance = await initI18next(savedLanguage);
      setI18nInstance(instance);
    };

    initializeI18n();
  }, [locale]);

  if (!i18nInstance) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return <I18nextProvider i18n={i18nInstance}>{children}</I18nextProvider>;
}
