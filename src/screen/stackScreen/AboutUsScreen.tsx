
import React, {useEffect, useState} from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {StyleSheet} from 'react-native-unistyles';

import {
  Target,
  Eye,
  UsersRound,
} from 'lucide-react-native';

import ScreenHeader from '../../components/common/ScreenHeader';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

import {getAbout} from '../../api/services/aboutService';

// ========================================
// STATIC ABOUT FEATURES
// ========================================

const aboutFeatures = [
  {
    id: '1',
    titleKey: 'about.missionTitle',
    descriptionKey: 'about.missionDescription',
    Icon: Target,
  },
  {
    id: '2',
    titleKey: 'about.visionTitle',
    descriptionKey: 'about.visionDescription',
    Icon: Eye,
  },
  {
    id: '3',
    titleKey: 'about.purposeTitle',
    descriptionKey: 'about.purposeDescription',
    Icon: UsersRound,
  },
];

// ========================================
// HTML CONTENT CONVERTER
// ========================================

const htmlToParagraphs = html => {
  if (typeof html !== 'string' || !html.trim()) {
    return [];
  }

  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .split('\n')
    .map(item => item.trim())
    .filter(Boolean);
};

// ========================================
// ABOUT US SCREEN
// ========================================

const AboutUsScreen = ({navigation}) => {
  const {t} = useTranslation();
  const fonts = useAppFonts();

  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);

  // ========================================
  // FETCH ABOUT API
  // ========================================

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const response = await getAbout();

        console.log('ABOUT API RESPONSE:', response);

        if (response?.status && response?.data) {
          setAbout(response.data);
        }
      } catch (error) {
        console.log(
          'ABOUT API ERROR:',
          error?.response?.data || error,
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAbout();
  }, []);

  // ========================================
  // API DATA
  // ========================================

  const shortContent = about?.short_content || '';

  const paragraphs = htmlToParagraphs(about?.content).filter(
    paragraph => paragraph !== shortContent.trim(),
  );

  const imageUrl =
    typeof about?.image === 'string'
      ? about.image.trim()
      : '';

  return (
    <View style={styles.container}>

      {/* Reusable Screen Header */}
      <ScreenHeader
        title={t('navigation.aboutUs')}
        navigation={navigation}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>

        {/* API Hero Image */}
        {loading ? (
          <View style={styles.heroLoader}>
            <ActivityIndicator color="#61230F" />
          </View>
        ) : imageUrl && !imageFailed ? (
          <Image
            source={{uri: imageUrl}}
            style={styles.heroImage}
            resizeMode="cover"
            onError={() => {
              console.log('ABOUT IMAGE FAILED:', imageUrl);
              setImageFailed(true);
            }}
          />
        ) : null}

        {/* About Introduction */}
        <View style={styles.introContainer}>

          <View style={styles.sectionLabelContainer}>
            <View style={styles.labelLine} />

            <Text
              style={[
                styles.sectionLabel,
                {fontFamily: fonts.bold},
              ]}>
              {t('about.sectionLabel')}
            </Text>

            <View style={styles.labelLine} />
          </View>

          <Text
            style={[
              styles.heading,
              {fontFamily: fonts.bold},
            ]}>
            {t('about.heading')}
          </Text>

          {/* API Short Content */}
          {loading ? (
            <ActivityIndicator
              color="#61230F"
              style={styles.contentLoader}
            />
          ) : shortContent ? (
            <Text
              style={[
                styles.introDescription,
                {fontFamily: fonts.regular},
              ]}>
              {shortContent}
            </Text>
          ) : null}

          {/* API Detailed Content */}
          {paragraphs.map((paragraph, index) => (
            <Text
              key={index}
              style={[
                styles.introDescription,
                styles.detailDescription,
                {fontFamily: fonts.regular},
              ]}>
              {paragraph}
            </Text>
          ))}

        </View>

        {/* Mission, Vision and Purpose */}
        <View style={styles.featuresContainer}>

          {aboutFeatures.map(item => {
            const FeatureIcon = item.Icon;

            return (
              <View
                key={item.id}
                style={styles.featureCard}>

                <View style={styles.iconContainer}>
                  <FeatureIcon
                    size={moderateScale(25)}
                    color="#C18A32"
                    strokeWidth={2}
                  />
                </View>

                <View style={styles.featureTextContainer}>
                  <Text
                    style={[
                      styles.featureTitle,
                      {fontFamily: fonts.bold},
                    ]}>
                    {t(item.titleKey)}
                  </Text>

                  <Text
                    style={[
                      styles.featureDescription,
                      {fontFamily: fonts.regular},
                    ]}>
                    {t(item.descriptionKey)}
                  </Text>
                </View>

              </View>
            );
          })}

        </View>

        {/* Existing Cultural Image */}
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=1200',
          }}
          style={styles.culturalImage}
          resizeMode="cover"
        />

      </ScrollView>
    </View>
  );
};

export default AboutUsScreen;

// ========================================
// STYLES
// ========================================

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  scrollContent: {
    paddingBottom: spacing(4),
  },

  heroImage: {
    width: '100%',
    height: moderateScale(230),
  },

  heroLoader: {
    width: '100%',
    height: moderateScale(145),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E8DDD0',
  },

  contentLoader: {
    marginVertical: spacing(2),
  },

  introContainer: {
    paddingHorizontal: spacing(2),
    paddingTop: spacing(2.5),
    alignItems: 'center',
  },

  sectionLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing(1),
    marginBottom: spacing(1.5),
  },

  labelLine: {
    width: moderateScale(22),
    height: moderateScale(1.5),
    backgroundColor: '#D8BD91',
  },

  sectionLabel: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.text,
    fontSize: fontSize(10),
    letterSpacing: 2,
  },

  heading: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    fontSize: fontSize(20),
    textAlign: 'center',
    lineHeight: moderateScale(26),
    marginBottom: spacing(1.5),
  },

  introDescription: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(12),
    lineHeight: moderateScale(19),
    textAlign: 'center',
    opacity: 0.85,
  },

  detailDescription: {
    marginTop: spacing(1.5),
  },

  featuresContainer: {
    paddingHorizontal: spacing(2),
    marginTop: spacing(2.5),
    gap: spacing(1.5),
  },

  featureCard: {
    minHeight: moderateScale(66),
    backgroundColor: theme.colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing(1.5),
    paddingVertical: spacing(1.5),
    gap: spacing(1.5),
    borderRadius: moderateScale(2),
  },

  iconContainer: {
    width: moderateScale(38),
    height: moderateScale(38),
    alignItems: 'center',
    justifyContent: 'center',
  },

  featureTextContainer: {
    flex: 1,
  },

  featureTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.text,
    fontSize: fontSize(12),
    marginBottom: spacing(0.5),
  },

  featureDescription: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(11),
    lineHeight: moderateScale(16),
    opacity: 0.8,
  },

  culturalImage: {
    width: '90%',
    height: moderateScale(110),
    alignSelf: 'center',
    marginTop: spacing(2),
  },
}));





















// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   ScrollView,
// } from 'react-native';

// import {useTranslation} from 'react-i18next';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   Target,
//   Eye,
//   UsersRound,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// const aboutFeatures = [
//   {
//     id: '1',
//     titleKey: 'about.missionTitle',
//     descriptionKey: 'about.missionDescription',
//     Icon: Target,
//   },
//   {
//     id: '2',
//     titleKey: 'about.visionTitle',
//     descriptionKey: 'about.visionDescription',
//     Icon: Eye,
//   },
//   {
//     id: '3',
//     titleKey: 'about.purposeTitle',
//     descriptionKey: 'about.purposeDescription',
//     Icon: UsersRound,
//   },
// ];

// const AboutUsScreen = ({navigation}) => {
//   const {t} = useTranslation();
//   const fonts = useAppFonts();

//   return (
//     <View style={styles.container}>

//       {/* Reusable Screen Header */}
//       <ScreenHeader
//         title={t('navigation.aboutUs')}
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//       >

//         {/* Temple Banner */}
//         <Image
//           source={{
//             uri: 'https://images.unsplash.com/photo-1606293926075-69a00db68175?w=1200',
//           }}
//           style={styles.heroImage}
//           resizeMode="cover"
//         />

//         {/* About Introduction */}
//         <View style={styles.introContainer}>

//           <View style={styles.sectionLabelContainer}>
//             <View style={styles.labelLine} />

//             <Text
//               style={[
//                 styles.sectionLabel,
//                 {fontFamily: fonts.bold},
//               ]}>
//               {t('about.sectionLabel')}
//             </Text>

//             <View style={styles.labelLine} />
//           </View>

//           <Text
//             style={[
//               styles.heading,
//               {fontFamily: fonts.bold},
//             ]}>
//             {t('about.heading')}
//           </Text>

//           <Text
//             style={[
//               styles.introDescription,
//               {fontFamily: fonts.regular},
//             ]}>
//             {t('about.introduction')}
//           </Text>

//         </View>

//         {/* Mission, Vision and Purpose */}
//         <View style={styles.featuresContainer}>

//           {aboutFeatures.map(item => {
//             const FeatureIcon = item.Icon;

//             return (
//               <View
//                 key={item.id}
//                 style={styles.featureCard}
//               >

//                 <View style={styles.iconContainer}>
//                   <FeatureIcon
//                     size={moderateScale(25)}
//                     color="#C18A32"
//                     strokeWidth={2}
//                   />
//                 </View>

//                 <View style={styles.featureTextContainer}>
//                   <Text
//                     style={[
//                       styles.featureTitle,
//                       {fontFamily: fonts.bold},
//                     ]}>
//                     {t(item.titleKey)}
//                   </Text>

//                   <Text
//                     style={[
//                       styles.featureDescription,
//                       {fontFamily: fonts.regular},
//                     ]}>
//                     {t(item.descriptionKey)}
//                   </Text>
//                 </View>

//               </View>
//             );
//           })}

//         </View>

//         {/* Cultural Image */}
//         <Image
//           source={{
//             uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=1200',
//           }}
//           style={styles.culturalImage}
//           resizeMode="cover"
//         />

//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   scrollContent: {
//     paddingBottom: spacing(4),
//   },

//   heroImage: {
//     width: '100%',
//     height: moderateScale(145),
//   },

//   introContainer: {
//     paddingHorizontal: spacing(2),
//     paddingTop: spacing(2.5),
//     alignItems: 'center',
//   },

//   sectionLabelContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: spacing(1),
//     marginBottom: spacing(1.5),
//   },

//   labelLine: {
//     width: moderateScale(22),
//     height: moderateScale(1.5),
//     backgroundColor: '#D8BD91',
//   },

//   sectionLabel: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.text,
//     fontSize: fontSize(10),
//     letterSpacing: 2,
//   },

//   heading: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(20),
//     textAlign: 'center',
//     lineHeight: moderateScale(26),
//     marginBottom: spacing(1.5),
//   },

//   introDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(19),
//     textAlign: 'center',
//     opacity: 0.85,
//   },

//   featuresContainer: {
//     paddingHorizontal: spacing(2),
//     marginTop: spacing(2.5),
//     gap: spacing(1.5),
//   },

//   featureCard: {
//     minHeight: moderateScale(66),
//     backgroundColor: theme.colors.card,
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: spacing(1.5),
//     paddingVertical: spacing(1.5),
//     gap: spacing(1.5),
//     borderRadius: moderateScale(2),
//   },

//   iconContainer: {
//     width: moderateScale(38),
//     height: moderateScale(38),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   featureTextContainer: {
//     flex: 1,
//   },

//   featureTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     marginBottom: spacing(0.5),
//   },

//   featureDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     lineHeight: moderateScale(16),
//     opacity: 0.8,
//   },

//   culturalImage: {
//     width: '90%',
//     height: moderateScale(110),
//     alignSelf: 'center',
//     marginTop: spacing(2),
//   },
// }));

export default AboutUsScreen;

// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   ScrollView,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   Target,
//   Eye,
//   UsersRound,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const aboutFeatures = [
//   {
//     id: '1',
//     title: 'Our Mission',
//     description:
//       'To work for education, social upliftment and cultural preservation.',
//     Icon: Target,
//   },
//   {
//     id: '2',
//     title: 'Our Vision',
//     description:
//       'A well-connected, educated and socially strong Brahmin community.',
//     Icon: Eye,
//   },
//   {
//     id: '3',
//     title: 'Our Purpose',
//     description:
//       'To unite, support and empower the Brahmin community.',
//     Icon: UsersRound,
//   },
// ];

// const AboutUsScreen = ({navigation}) => {
//   return (
//     <View style={styles.container}>

//       {/* Reusable Screen Header */}
//       <ScreenHeader
//         title="About Us"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//       >

//         {/* Temple Banner */}
//         <Image
//           source={{
//             uri: 'https://images.unsplash.com/photo-1606293926075-69a00db68175?w=1200',
//           }}
//           style={styles.heroImage}
//           resizeMode="cover"
//         />

//         {/* About Introduction */}
//         <View style={styles.introContainer}>

//           <View style={styles.sectionLabelContainer}>
//             <View style={styles.labelLine} />

//             <Text style={styles.sectionLabel}>
//               ABOUT BRAHMIN SAMAJ
//             </Text>

//             <View style={styles.labelLine} />
//           </View>

//           <Text style={styles.heading}>
//             United by Tradition,
//             {'\n'}
//             Connected by Values
//           </Text>

//           <Text style={styles.introDescription}>
//             Brahmin Samaj is a community platform dedicated to
//             bringing together Brahmins from across the country
//             to preserve our rich cultural heritage, promote
//             education, social welfare and strengthen mutual
//             connections.
//           </Text>

//         </View>

//         {/* Mission, Vision and Purpose */}
//         <View style={styles.featuresContainer}>

//           {aboutFeatures.map(item => {
//             const FeatureIcon = item.Icon;

//             return (
//               <View
//                 key={item.id}
//                 style={styles.featureCard}
//               >

//                 <View style={styles.iconContainer}>
//                   <FeatureIcon
//                     size={moderateScale(25)}
//                     color="#C18A32"
//                     strokeWidth={2}
//                   />
//                 </View>

//                 <View style={styles.featureTextContainer}>
//                   <Text style={styles.featureTitle}>
//                     {item.title}
//                   </Text>

//                   <Text style={styles.featureDescription}>
//                     {item.description}
//                   </Text>
//                 </View>

//               </View>
//             );
//           })}

//         </View>

//         {/* Cultural Image */}
//         <Image
//           source={{
//             uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=1200',
//           }}
//           style={styles.culturalImage}
//           resizeMode="cover"
//         />

//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   scrollContent: {
//     paddingBottom: spacing(4),
//   },

//   heroImage: {
//     width: '100%',
//     height: moderateScale(145),
//   },

//   introContainer: {
//     paddingHorizontal: spacing(2),
//     paddingTop: spacing(2.5),
//     alignItems: 'center',
//   },

//   sectionLabelContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: spacing(1),
//     marginBottom: spacing(1.5),
//   },

//   labelLine: {
//     width: moderateScale(22),
//     height: moderateScale(1.5),
//     backgroundColor: '#D8BD91',
//   },

//   sectionLabel: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.text,
//     fontSize: fontSize(10),
//     letterSpacing: 2,
//   },

//   heading: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(20),
//     textAlign: 'center',
//     lineHeight: moderateScale(26),
//     marginBottom: spacing(1.5),
//   },

//   introDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(19),
//     textAlign: 'center',
//     opacity: 0.85,
//   },

//   featuresContainer: {
//     paddingHorizontal: spacing(2),
//     marginTop: spacing(2.5),
//     gap: spacing(1.5),
//   },

//   featureCard: {
//     minHeight: moderateScale(66),
//     backgroundColor: theme.colors.card,
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: spacing(1.5),
//     paddingVertical: spacing(1.5),
//     gap: spacing(1.5),
//     borderRadius: moderateScale(2),
//   },

//   iconContainer: {
//     width: moderateScale(38),
//     height: moderateScale(38),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   featureTextContainer: {
//     flex: 1,
//   },

//   featureTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     marginBottom: spacing(0.5),
//   },

//   featureDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     lineHeight: moderateScale(16),
//     opacity: 0.8,
//   },

//   culturalImage: {
//     width: '90%',
//     height: moderateScale(110),
//     alignSelf: 'center',
//     marginTop: spacing(2),
//   },
// }));

// export default AboutUsScreen;











// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   ScrollView,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   Target,
//   Eye,
//   UsersRound,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const aboutFeatures = [
//   {
//     id: '1',
//     title: 'Our Mission',
//     description:
//       'To work for education, social upliftment and cultural preservation.',
//     Icon: Target,
//   },
//   {
//     id: '2',
//     title: 'Our Vision',
//     description:
//       'A well-connected, educated and socially strong Brahmin community.',
//     Icon: Eye,
//   },
//   {
//     id: '3',
//     title: 'Our Purpose',
//     description:
//       'To unite, support and empower the Brahmin community.',
//     Icon: UsersRound,
//   },
// ];

// const AboutUsScreen = ({navigation}) => {
//   return (
//     <View style={styles.container}>

//       {/* Reusable Screen Header */}
//       <ScreenHeader
//         title="About Us"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//       >

//         {/* Temple Banner */}
//         <Image
//           source={{
//             uri: 'https://images.unsplash.com/photo-1606293926075-69a00db68175?w=1200',
//           }}
//           style={styles.heroImage}
//           resizeMode="cover"
//         />

//         {/* About Introduction */}
//         <View style={styles.introContainer}>

//           <View style={styles.sectionLabelContainer}>
//             <View style={styles.labelLine} />

//             <Text style={styles.sectionLabel}>
//               ABOUT BRAHMIN SAMAJ
//             </Text>

//             <View style={styles.labelLine} />
//           </View>

//           <Text style={styles.heading}>
//             United by Tradition,
//             {'\n'}
//             Connected by Values
//           </Text>

//           <Text style={styles.introDescription}>
//             Brahmin Samaj is a community platform dedicated to
//             bringing together Brahmins from across the country
//             to preserve our rich cultural heritage, promote
//             education, social welfare and strengthen mutual
//             connections.
//           </Text>

//         </View>

//         {/* Mission, Vision and Purpose */}
//         <View style={styles.featuresContainer}>

//           {aboutFeatures.map(item => {
//             const FeatureIcon = item.Icon;

//             return (
//               <View
//                 key={item.id}
//                 style={styles.featureCard}
//               >

//                 <View style={styles.iconContainer}>
//                   <FeatureIcon
//                     size={moderateScale(25)}
//                     color="#C18A32"
//                     strokeWidth={2}
//                   />
//                 </View>

//                 <View style={styles.featureTextContainer}>
//                   <Text style={styles.featureTitle}>
//                     {item.title}
//                   </Text>

//                   <Text style={styles.featureDescription}>
//                     {item.description}
//                   </Text>
//                 </View>

//               </View>
//             );
//           })}

//         </View>

//         {/* Cultural Image */}
//         <Image
//           source={{
//             uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=1200',
//           }}
//           style={styles.culturalImage}
//           resizeMode="cover"
//         />

//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   scrollContent: {
//     paddingBottom: spacing(4),
//   },

//   heroImage: {
//     width: '100%',
//     height: moderateScale(145),
//   },

//   introContainer: {
//     paddingHorizontal: spacing(2),
//     paddingTop: spacing(2.5),
//     alignItems: 'center',
//   },

//   sectionLabelContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: spacing(1),
//     marginBottom: spacing(1.5),
//   },

//   labelLine: {
//     width: moderateScale(22),
//     height: moderateScale(1.5),
//     backgroundColor: '#D8BD91',
//   },

//   sectionLabel: {
//     color: theme.colors.text,
//     fontSize: fontSize(10),
//     fontWeight: '700',
//     letterSpacing: 2,
//   },

//   heading: {
//     color: theme.colors.primary,
//     fontSize: fontSize(20),
//     fontWeight: '800',
//     textAlign: 'center',
//     lineHeight: moderateScale(26),
//     marginBottom: spacing(1.5),
//   },

//   introDescription: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(19),
//     textAlign: 'center',
//     opacity: 0.85,
//   },

//   featuresContainer: {
//     paddingHorizontal: spacing(2),
//     marginTop: spacing(2.5),
//     gap: spacing(1.5),
//   },

//   featureCard: {
//     minHeight: moderateScale(66),
//     backgroundColor: theme.colors.card,
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: spacing(1.5),
//     paddingVertical: spacing(1.5),
//     gap: spacing(1.5),
//     borderRadius: moderateScale(2),
//   },

//   iconContainer: {
//     width: moderateScale(38),
//     height: moderateScale(38),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   featureTextContainer: {
//     flex: 1,
//   },

//   featureTitle: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     fontWeight: '700',
//     marginBottom: spacing(0.5),
//   },

//   featureDescription: {
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     lineHeight: moderateScale(16),
//     opacity: 0.8,
//   },

//   culturalImage: {
//     width: '90%',
//     height: moderateScale(110),
//     alignSelf: 'center',
//     marginTop: spacing(2),
//   },
// }));

// export default AboutUsScreen;
