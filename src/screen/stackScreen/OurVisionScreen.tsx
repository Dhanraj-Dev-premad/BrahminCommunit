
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
  UsersRound,
  BookOpen,
  Landmark,
} from 'lucide-react-native';

import ScreenHeader from '../../components/common/ScreenHeader';
import VisionInfoCard from '../../components/cards/VisionInfoCard';

import useAppFonts from '../../hooks/useAppFonts';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import {getVision} from '../../api/services/visionService';

// ========================================
// STATIC VISION CARDS
// ========================================

const visionData = [
  {
    id: '1',
    titleKey: 'ourVision.communityUnity',
    descriptionKey: 'ourVision.communityUnityDescription',
    Icon: UsersRound,
  },
  {
    id: '2',
    titleKey: 'ourVision.educationKnowledge',
    descriptionKey: 'ourVision.educationKnowledgeDescription',
    Icon: BookOpen,
  },
  {
    id: '3',
    titleKey: 'ourVision.culturalPreservation',
    descriptionKey: 'ourVision.culturalPreservationDescription',
    Icon: Landmark,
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
// OUR VISION SCREEN
// ========================================

const OurVisionScreen = ({navigation}) => {
  const {t} = useTranslation();
  const fonts = useAppFonts();

  const [vision, setVision] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageFailed, setImageFailed] = useState(false);

  // ========================================
  // FETCH VISION API
  // ========================================

  useEffect(() => {
    const fetchVision = async () => {
      try {
        const response = await getVision();

        if (response?.status && response?.data) {
          setVision(response.data);
        }
      } catch (error) {
        console.log(
          'VISION API ERROR:',
          error?.response?.data || error,
        );
      } finally {
        setLoading(false);
      }
    };

    fetchVision();
  }, []);

  // ========================================
  // PREPARE CONTENT
  // ========================================

  const description = vision?.short_content || '';

  const paragraphs = htmlToParagraphs(vision?.content).filter(
    paragraph => paragraph !== description.trim(),
  );

  const imageUrl =
    typeof vision?.image === 'string'
      ? vision.image.trim()
      : '';

  return (
    <View style={styles.container}>

      {/* Reusable Header */}
      <ScreenHeader
        title={t('ourVision.title')}
        navigation={navigation}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>

        {/* Static Lotus Logo */}
        <Image
          source={require('../../assets/images/vision-lotus-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Vision Heading */}
        <Text
          style={[
            styles.heading,
            {fontFamily: fonts.bold},
          ]}>
          {t('ourVision.mainHeading')}
        </Text>

        {/* API Vision Image */}
        {loading ? (
          <View style={styles.imageLoader}>
            <ActivityIndicator color={styles.loader.color} />
          </View>
        ) : imageUrl && !imageFailed ? (
          <Image
            source={{uri: imageUrl}}
            style={styles.visionImage}
            resizeMode="cover"
            onError={() => {
              console.log('VISION IMAGE FAILED:', imageUrl);
              setImageFailed(true);
            }}
          />
        ) : null}

        {/* API Vision Description */}
        {loading ? (
          <ActivityIndicator
            color="#61230F"
            style={styles.contentLoader}
          />
        ) : (
          <>
            {description ? (
              <Text
                style={[
                  styles.description,
                  {fontFamily: fonts.regular},
                ]}>
                {description}
              </Text>
            ) : null}

            {/* Detailed API Content */}
            {paragraphs.map((paragraph, index) => (
              <Text
                key={index}
                style={[
                  styles.description,
                  styles.detailDescription,
                  {fontFamily: fonts.regular},
                ]}>
                {paragraph}
              </Text>
            ))}
          </>
        )}

        {/* Existing Static Vision Cards */}
        <View style={styles.cardsContainer}>
          {visionData.map(item => (
            <VisionInfoCard
              key={item.id}
              title={t(item.titleKey)}
              description={t(item.descriptionKey)}
              Icon={item.Icon}
              onPress={() => {}}
            />
          ))}
        </View>

      </ScrollView>
    </View>
  );
};

export default OurVisionScreen;

// ========================================
// STYLES
// ========================================

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  content: {
    paddingHorizontal: spacing(2),
    paddingTop: spacing(3),
    paddingBottom: spacing(4),
  },

  logo: {
    width: moderateScale(70),
    height: moderateScale(36),
    alignSelf: 'center',
    marginBottom: spacing(1.5),
  },

  heading: {
    color: theme.colors.primary,
    fontSize: fontSize(20),
    textAlign: 'center',
    lineHeight: moderateScale(25),
    marginBottom: spacing(2),
  },

  // Separate API Image
  visionImage: {
    width: '100%',
    height: moderateScale(175),
    borderRadius: moderateScale(12),
    marginBottom: spacing(2.5),
    backgroundColor: '#E8DDD0',
  },

  imageLoader: {
    width: '100%',
    height: moderateScale(175),
    borderRadius: moderateScale(12),
    backgroundColor: '#E8DDD0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing(2.5),
  },

  loader: {
    color: '#61230F',
  },

  contentLoader: {
    marginVertical: spacing(2),
  },

  description: {
    color: theme.colors.text,
    fontSize: fontSize(12),
    lineHeight: moderateScale(19),
    textAlign: 'center',
    paddingHorizontal: spacing(1.5),
    opacity: 0.85,
    marginBottom: spacing(2.5),
  },

  detailDescription: {
    textAlign: 'left',
    marginBottom: spacing(2),
  },

  cardsContainer: {
    marginTop: spacing(0.5),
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
//   UsersRound,
//   BookOpen,
//   Landmark,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';
// import VisionInfoCard from '../../components/cards/VisionInfoCard';

// import useAppFonts from '../../hooks/useAppFonts';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const visionData = [
//   {
//     id: '1',
//     titleKey: 'ourVision.communityUnity',
//     descriptionKey: 'ourVision.communityUnityDescription',
//     Icon: UsersRound,
//   },
//   {
//     id: '2',
//     titleKey: 'ourVision.educationKnowledge',
//     descriptionKey: 'ourVision.educationKnowledgeDescription',
//     Icon: BookOpen,
//   },
//   {
//     id: '3',
//     titleKey: 'ourVision.culturalPreservation',
//     descriptionKey: 'ourVision.culturalPreservationDescription',
//     Icon: Landmark,
//   },
// ];

// const OurVisionScreen = ({navigation}) => {
//   const {t} = useTranslation();
//   const fonts = useAppFonts();

//   return (
//     <View style={styles.container}>

//       {/* Reusable Header */}
//       <ScreenHeader
//         title={t('ourVision.title')}
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.content}
//       >

//         {/* Lotus Logo */}
//         <Image
//           source={require('../../assets/images/vision-lotus-logo.png')}
//           style={styles.logo}
//           resizeMode="contain"
//         />

//         {/* Vision Heading */}
//         <Text
//           style={[
//             styles.heading,
//             {fontFamily: fonts.bold},
//           ]}>
//           {t('ourVision.mainHeading')}
//         </Text>

//         {/* Vision Description */}
//         <Text
//           style={[
//             styles.description,
//             {fontFamily: fonts.regular},
//           ]}>
//           {t('ourVision.mainDescription')}
//         </Text>

//         {/* Reusable Vision Cards */}
//         <View style={styles.cardsContainer}>
//           {visionData.map(item => (
//             <VisionInfoCard
//               key={item.id}
//               title={t(item.titleKey)}
//               description={t(item.descriptionKey)}
//               Icon={item.Icon}
//               onPress={() => {
//                 // Add navigation or action here if needed.
//               }}
//             />
//           ))}
//         </View>

//       </ScrollView>
//     </View>
//   );
// };

// export default OurVisionScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   content: {
//     paddingHorizontal: spacing(2),
//     paddingTop: spacing(3),
//     paddingBottom: spacing(4),
//   },

//   logo: {
//     width: moderateScale(70),
//     height: moderateScale(36),
//     alignSelf: 'center',
//     marginBottom: spacing(1.5),
//   },

//   heading: {
//     color: theme.colors.primary,
//     fontSize: fontSize(20),
//     textAlign: 'center',
//     lineHeight: moderateScale(25),
//     marginBottom: spacing(1.5),
//   },

//   description: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(19),
//     textAlign: 'center',
//     paddingHorizontal: spacing(1.5),
//     opacity: 0.85,
//     marginBottom: spacing(2.5),
//   },

//   cardsContainer: {
//     marginTop: spacing(0.5),
//   },
// }));












// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   ScrollView,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   UsersRound,
//   BookOpen,
//   Landmark,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';
// import VisionInfoCard from '../../components/cards/VisionInfoCard';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const visionData = [
//   {
//     id: '1',
//     title: 'Community Unity',
//     description:
//       'To strengthen bonds and foster togetherness among all members.',
//     Icon: UsersRound,
//   },
//   {
//     id: '2',
//     title: 'Education & Knowledge',
//     description:
//       'To promote education, skill development and guidance for future generations.',
//     Icon: BookOpen,
//   },
//   {
//     id: '3',
//     title: 'Cultural Preservation',
//     description:
//       'To conserve and celebrate our Vedic traditions, values and heritage.',
//     Icon: Landmark,
//   },
// ];

// const OurVisionScreen = ({navigation}) => {
//   return (
//     <View style={styles.container}>

//       {/* Reusable Header */}
//       <ScreenHeader
//         title="Our Vision"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.content}
//       >

//         {/* Lotus Logo */}
//         <Image
//           source={require('../../assets/images/vision-lotus-logo.png')}
//           style={styles.logo}
//           resizeMode="contain"
//         />

//         {/* Vision Heading */}
//         <Text style={styles.heading}>
//           Our Vision for a Stronger
//           {'\n'}
//           Community
//         </Text>

//         {/* Vision Description */}
//         <Text style={styles.description}>
//           A well-connected, educated and socially
//           empowered Brahmin community that preserves
//           its rich heritage and contributes to society.
//         </Text>

//         {/* Reusable Vision Cards */}
//         <View style={styles.cardsContainer}>
//           {visionData.map(item => (
//             <VisionInfoCard
//               key={item.id}
//               title={item.title}
//               description={item.description}
//               Icon={item.Icon}
//               onPress={() => {
//                 // Add navigation or action here if needed.
//               }}
//             />
//           ))}
//         </View>

//       </ScrollView>
//     </View>
//   );
// };

// export default OurVisionScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   content: {
//     paddingHorizontal: spacing(2),
//     paddingTop: spacing(3),
//     paddingBottom: spacing(4),
//   },

//   logo: {
//     width: moderateScale(70),
//     height: moderateScale(36),
//     alignSelf: 'center',
//     marginBottom: spacing(1.5),
//   },

//   heading: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(20),
//     textAlign: 'center',
//     lineHeight: moderateScale(25),
//     marginBottom: spacing(1.5),
//   },

//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(19),
//     textAlign: 'center',
//     paddingHorizontal: spacing(1.5),
//     opacity: 0.85,
//     marginBottom: spacing(2.5),
//   },

//   cardsContainer: {
//     marginTop: spacing(0.5),
//   },
// }));













// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   ScrollView,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   UsersRound,
//   BookOpen,
//   Landmark,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';
// import VisionInfoCard from '../../components/cards/VisionInfoCard';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const visionData = [
//   {
//     id: '1',
//     title: 'Community Unity',
//     description:
//       'To strengthen bonds and foster togetherness among all members.',
//     Icon: UsersRound,
//   },
//   {
//     id: '2',
//     title: 'Education & Knowledge',
//     description:
//       'To promote education, skill development and guidance for future generations.',
//     Icon: BookOpen,
//   },
//   {
//     id: '3',
//     title: 'Cultural Preservation',
//     description:
//       'To conserve and celebrate our Vedic traditions, values and heritage.',
//     Icon: Landmark,
//   },
// ];

// const OurVisionScreen = ({navigation}) => {
//   return (
//     <View style={styles.container}>

//       {/* Reusable Header */}
//       <ScreenHeader
//         title="Our Vision"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.content}
//       >

//         {/* Lotus Logo */}
//         <Image
//           source={require('../../assets/images/vision-lotus-logo.png')}
//           style={styles.logo}
//           resizeMode="contain"
//         />

//         {/* Vision Heading */}
//         <Text style={styles.heading}>
//           Our Vision for a Stronger
//           {'\n'}
//           Community
//         </Text>

//         {/* Vision Description */}
//         <Text style={styles.description}>
//           A well-connected, educated and socially
//           empowered Brahmin community that preserves
//           its rich heritage and contributes to society.
//         </Text>

//         {/* Reusable Vision Cards */}
//         <View style={styles.cardsContainer}>
//           {visionData.map(item => (
//             <VisionInfoCard
//               key={item.id}
//               title={item.title}
//               description={item.description}
//               Icon={item.Icon}
//               onPress={() => {
//                 // Add navigation or action here if needed.
//               }}
//             />
//           ))}
//         </View>

//       </ScrollView>
//     </View>
//   );
// };

// export default OurVisionScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   content: {
//     paddingHorizontal: spacing(2),
//     paddingTop: spacing(3),
//     paddingBottom: spacing(4),
//   },

//   logo: {
//     width: moderateScale(70),
//     height: moderateScale(36),
//     alignSelf: 'center',
//     marginBottom: spacing(1.5),
//   },

//   heading: {
//     color: theme.colors.primary,
//     fontSize: fontSize(20),
//     fontWeight: '800',
//     textAlign: 'center',
//     lineHeight: moderateScale(25),
//     marginBottom: spacing(1.5),
//   },

//   description: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(19),
//     textAlign: 'center',
//     paddingHorizontal: spacing(1.5),
//     opacity: 0.85,
//     marginBottom: spacing(2.5),
//   },

//   cardsContainer: {
//     marginTop: spacing(0.5),
//   },
// }));
