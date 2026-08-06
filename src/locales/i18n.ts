import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './en.json';
import zh from './zh.json';
import es from './es.json';
import de from './de.json';
import fr from './fr.json';
import ar from './ar.json';

const resources = {
  en: { translation: en },
  zh: { translation: zh },
  es: { translation: es },
  de: { translation: de },
  fr: { translation: fr },
  ar: { translation: ar },
};

const savedLang = (typeof window !== 'undefined' && localStorage.getItem('serveway_language')) || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLang,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
