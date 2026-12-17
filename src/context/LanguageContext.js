
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import i18n from '../localization/i18n';

const LanguageContext = createContext(null);

const LANGUAGE_KEY = 'appLanguage';

export const LanguageProvider = ({children}) => {
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(true);

  // Load saved language when app starts
  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);

        const selectedLanguage =
          savedLanguage === 'hi' ? 'hi' : 'en';

        await i18n.changeLanguage(selectedLanguage);

        setLanguage(selectedLanguage);
      } catch (error) {
        console.log('Language loading error:', error);
      } finally {
        setLoading(false);
      }
    };

    loadLanguage();
  }, []);

  // Change and save language
  const changeLanguage = async selectedLanguage => {
  if (!['en', 'hi'].includes(selectedLanguage)) {
    return;
  }

  try {
    await i18n.changeLanguage(selectedLanguage);

    await AsyncStorage.setItem(
      LANGUAGE_KEY,
      selectedLanguage,
    );

    setLanguage(selectedLanguage);
  } catch (error) {
    console.log('Language changing error:', error);
  }
};

  const value = {
    language,
    loading,
    changeLanguage,
    isHindi: language === 'hi',
    isEnglish: language === 'en',
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook
export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      'useLanguage must be used inside LanguageProvider',
    );
  }

  return context;
};

export default LanguageContext;
