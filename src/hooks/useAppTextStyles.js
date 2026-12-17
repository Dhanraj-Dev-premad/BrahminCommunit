
import {textStyles} from '../styles/textStyles';
import useAppFonts from './useAppFonts';

const useAppTextStyles = () => {
  const fontFamily = useAppFonts();

  return {
    h1: [
      textStyles.h1,
      {fontFamily: fontFamily.bold},
    ],

    h2: [
      textStyles.h2,
      {fontFamily: fontFamily.bold},
    ],

    h3: [
      textStyles.h3,
      {fontFamily: fontFamily.semiBold},
    ],

    sectionTitle: [
      textStyles.sectionTitle,
      {fontFamily: fontFamily.semiBold},
    ],

    body: [
      textStyles.body,
      {fontFamily: fontFamily.regular},
    ],

    bodyMedium: [
      textStyles.bodyMedium,
      {fontFamily: fontFamily.medium},
    ],

    caption: [
      textStyles.caption,
      {fontFamily: fontFamily.regular},
    ],

    button: [
      textStyles.button,
      {fontFamily: fontFamily.semiBold},
    ],
  };
};

export default useAppTextStyles;
