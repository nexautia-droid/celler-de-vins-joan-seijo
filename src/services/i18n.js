import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// 🔥 Importem TOTES les traduccions
import es from "../locales/es/translation.json";
import ca from "../locales/ca/translation.json";

i18n
  .use(initReactI18next)
  .init({
    lng: "es",
    fallbackLng: "es",
    preload: ["es", "ca"],
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      es: { translation: es },
      ca: { translation: ca },
    }
  });

export default i18n;
