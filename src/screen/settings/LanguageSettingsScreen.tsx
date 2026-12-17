
import React from 'react';

import {
  View,
  Text,
  Pressable,
  StatusBar,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {
  Languages,
  Check,
} from 'lucide-react-native';

import {useLanguage} from '../../context/LanguageContext';

import useAppFonts from '../../hooks/useAppFonts';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import ScreenHeader from '../../components/common/ScreenHeader';

const LanguageSettingsScreen = ({navigation}) => {
  const {t} = useTranslation();

  const fonts = useAppFonts();

  const {language, changeLanguage, loading} = useLanguage();

  const languages = [
    {
      code: 'en',
      title: 'English',
      subtitle: 'English',
    },
    {
      code: 'hi',
      title: 'हिन्दी',
      subtitle: 'Hindi',
    },
  ];

  const handleLanguageChange = async selectedLanguage => {
    if (selectedLanguage === language || loading) {
      return;
    }

    await changeLanguage(selectedLanguage);
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      {/* Header */}
      <ScreenHeader
        title={t('language.settingsTitle')}
        navigation={navigation}
      />

      {/* Introduction */}
      <View style={styles.introContainer}>
        <View style={styles.iconContainer}>
          <Languages
            size={moderateScale(30)}
            color="#8B641E"
          />
        </View>

        <Text
          style={[
            styles.title,
            {fontFamily: fonts.bold},
          ]}>
          {t('language.title')}
        </Text>

        <Text
          style={[
            styles.subtitle,
            {fontFamily: fonts.regular},
          ]}>
          {t('language.subtitle')}
        </Text>
      </View>

      {/* Language Options */}
      <View style={styles.optionsContainer}>
        {languages.map(item => {
          const isSelected = language === item.code;

          return (
            <Pressable
              key={item.code}
              style={[
                styles.languageCard,
                isSelected && styles.selectedCard,
              ]}
              disabled={loading}
              onPress={() => handleLanguageChange(item.code)}>

              <View style={styles.languageInfo}>
                <Text
                  style={[
                    styles.languageTitle,
                    {fontFamily: fonts.semiBold},
                  ]}>
                  {item.title}
                </Text>

                <Text
                  style={[
                    styles.languageSubtitle,
                    {fontFamily: fonts.regular},
                  ]}>
                  {item.subtitle}
                </Text>
              </View>

              {isSelected && (
                <View style={styles.checkContainer}>
                  <Check
                    size={moderateScale(18)}
                    color="#FFFFFF"
                  />
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export default LanguageSettingsScreen;

const styles = StyleSheet.create(() => ({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  introContainer: {
    alignItems: 'center',
    paddingHorizontal: spacing(3),
    paddingTop: spacing(5),
    paddingBottom: spacing(4),
  },

  iconContainer: {
    width: moderateScale(65),
    height: moderateScale(65),
    borderRadius: moderateScale(33),
    backgroundColor: '#F8F0DF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing(2),
  },

  title: {
    fontSize: fontSize(22),
    color: '#222222',
    marginBottom: spacing(1),
  },

  subtitle: {
    fontSize: fontSize(14),
    color: '#777777',
    textAlign: 'center',
  },

  optionsContainer: {
    paddingHorizontal: spacing(2),
    gap: spacing(2),
  },

  languageCard: {
    minHeight: moderateScale(75),
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: moderateScale(12),
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(2),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  selectedCard: {
    borderColor: '#B88A38',
    backgroundColor: '#FFFAF0',
  },

  languageInfo: {
    flex: 1,
  },

  languageTitle: {
    fontSize: fontSize(17),
    color: '#222222',
  },

  languageSubtitle: {
    fontSize: fontSize(12),
    color: '#888888',
    marginTop: moderateScale(3),
  },

  checkContainer: {
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(14),
    backgroundColor: '#B88A38',
    justifyContent: 'center',
    alignItems: 'center',
  },
}));














// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
//   StatusBar,
// } from 'react-native';

// import {useTranslation} from 'react-i18next';

// import {
//   Languages,
//   Check,
//   ArrowLeft,
// } from 'lucide-react-native';

// import {useLanguage} from '../../context/LanguageContext';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';
// import ScreenHeader from '../../components/common/ScreenHeader';

// const LanguageSettingsScreen = ({navigation}) => {
//   const {t} = useTranslation();

//   const {language, changeLanguage, loading} = useLanguage();

//   const languages = [
//     {
//       code: 'en',
//       title: 'English',
//       subtitle: 'English',
//     },
//     {
//       code: 'hi',
//       title: 'हिन्दी',
//       subtitle: 'Hindi',
//     },
//   ];

//   const handleLanguageChange = async selectedLanguage => {
//     if (selectedLanguage === language || loading) {
//       return;
//     }

//     await changeLanguage(selectedLanguage);
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar
//         barStyle="dark-content"
//         backgroundColor="#FFFFFF"
//       />

//       {/* Header */}
//        <ScreenHeader
//         title={t('Languages.title')}
//         navigation={navigation}
//       />
//       {/* Introduction */}
//       <View style={styles.introContainer}>
//         <View style={styles.iconContainer}>
//           <Languages
//             size={moderateScale(30)}
//             color="#8B641E"
//           />
//         </View>

//         <Text style={styles.title}>
//           {t('language.title')}
//         </Text>

//         <Text style={styles.subtitle}>
//           {t('language.subtitle')}
//         </Text>
//       </View>

//       {/* Language Options */}
//       <View style={styles.optionsContainer}>
//         {languages.map(item => {
//           const isSelected = language === item.code;

//           return (
//             <Pressable
//               key={item.code}
//               style={[
//                 styles.languageCard,
//                 isSelected && styles.selectedCard,
//               ]}
//               onPress={() => handleLanguageChange(item.code)}>

//               <View style={styles.languageInfo}>
//                 <Text style={styles.languageTitle}>
//                   {item.title}
//                 </Text>

//                 <Text style={styles.languageSubtitle}>
//                   {item.subtitle}
//                 </Text>
//               </View>

//               {isSelected && (
//                 <View style={styles.checkContainer}>
//                   <Check
//                     size={moderateScale(18)}
//                     color="#FFFFFF"
//                   />
//                 </View>
//               )}
//             </Pressable>
//           );
//         })}
//       </View>
//     </View>
//   );
// };

// export default LanguageSettingsScreen;

// const styles = StyleSheet.create(() => ({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },

//   header: {
//     height: moderateScale(58),
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: spacing(2),
//   },

//   backButton: {
//     width: moderateScale(40),
//     height: moderateScale(40),
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   headerTitle: {
//     flex: 1,
//     fontSize: fontSize(18),
//     fontWeight: '600',
//     color: '#222222',
//     marginLeft: spacing(1),
//   },

//   headerRight: {
//     width: moderateScale(40),
//   },

//   introContainer: {
//     alignItems: 'center',
//     paddingHorizontal: spacing(3),
//     paddingTop: spacing(5),
//     paddingBottom: spacing(4),
//   },

//   iconContainer: {
//     width: moderateScale(65),
//     height: moderateScale(65),
//     borderRadius: moderateScale(33),
//     backgroundColor: '#F8F0DF',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: spacing(2),
//   },

//   title: {
//     fontSize: fontSize(22),
//     fontWeight: '700',
//     color: '#222222',
//     marginBottom: spacing(1),
//   },

//   subtitle: {
//     fontSize: fontSize(14),
//     color: '#777777',
//     textAlign: 'center',
//   },

//   optionsContainer: {
//     paddingHorizontal: spacing(2),
//     gap: spacing(2),
//   },

//   languageCard: {
//     minHeight: moderateScale(75),
//     borderWidth: 1,
//     borderColor: '#E5E5E5',
//     borderRadius: moderateScale(12),
//     paddingHorizontal: spacing(2),
//     paddingVertical: spacing(2),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   selectedCard: {
//     borderColor: '#B88A38',
//     backgroundColor: '#FFFAF0',
//   },

//   languageInfo: {
//     flex: 1,
//   },

//   languageTitle: {
//     fontSize: fontSize(17),
//     fontWeight: '600',
//     color: '#222222',
//   },

//   languageSubtitle: {
//     fontSize: fontSize(12),
//     color: '#888888',
//     marginTop: moderateScale(3),
//   },

//   checkContainer: {
//     width: moderateScale(28),
//     height: moderateScale(28),
//     borderRadius: moderateScale(14),
//     backgroundColor: '#B88A38',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// }));
