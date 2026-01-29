import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import resourcesToBackend from "i18next-resources-to-backend";

i18n
  .use(initReactI18next)
  .use(
    resourcesToBackend((language: string) =>
      import(`./languages/${language}/translation.json`)
    )
  )
  .init({
    lng: "fa",                   
    fallbackLng: "fa",
    supportedLngs: ["fa", "en"],  

    interpolation: {
      escapeValue: false,        
    },

    detection: {
      order: [],             
    },

    partialBundledLanguages: true,
  });

export default i18n;