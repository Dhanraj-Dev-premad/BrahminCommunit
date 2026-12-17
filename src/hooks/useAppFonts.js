import {useLanguage} from '../context/LanguageContext';
import {fonts} from '../styles/typography';

const useAppFonts = () => {
  const {language} = useLanguage();

  return fonts[language] || fonts.en;
};

export default useAppFonts;