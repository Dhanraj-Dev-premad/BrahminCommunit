
import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';

import en from './languages/en.json';
import hi from './languages/hi.json';

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v4',

  resources: {
    en: {
      translation: en,
    },
    hi: {
      translation: hi,
    },
  },

  lng: 'en',
  fallbackLng: 'en',

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
