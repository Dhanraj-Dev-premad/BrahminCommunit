
import React from 'react';

import {
  View,
  Text,
  ScrollView,
  Image,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {CalendarDays} from 'lucide-react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

import ScreenHeader from '../../components/common/ScreenHeader';

const ArticleDetailsScreen = ({navigation, route}) => {
  const {t} = useTranslation();
  const fonts = useAppFonts();

  const article = route?.params?.article;

  if (!article || typeof article !== 'object') {
    return (
      <View style={styles.container}>
        <ScreenHeader
          title={t('articles.detailsTitle')}
          navigation={navigation}
        />

        <View style={styles.emptyContainer}>
          <Text
            style={[
              styles.emptyText,
              {fontFamily: fonts.regular},
            ]}>
            {t('articles.informationUnavailable')}
          </Text>
        </View>
      </View>
    );
  }

  const sections = Array.isArray(article.sections)
    ? article.sections
    : [];

  const content = Array.isArray(article.content)
    ? article.content
    : [];

  const hasImage =
    typeof article.image === 'string' &&
    article.image.trim().length > 0;

  return (
    <View style={styles.container}>
      <ScreenHeader
        title={t('articles.detailsTitle')}
        navigation={navigation}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>

        <View style={styles.articleCard}>

          {/* ARTICLE TITLE */}
          <Text
            style={[
              styles.articleTitle,
              {fontFamily: fonts.bold},
            ]}>
            {article.title || ''}
          </Text>

          {/* PUBLICATION DATE */}
          {article.date ? (
            <View style={styles.dateContainer}>
              <CalendarDays
                size={moderateScale(15)}
                color="#A45B25"
                strokeWidth={1.8}
              />

              <Text
                style={[
                  styles.dateText,
                  {fontFamily: fonts.regular},
                ]}>
                {article.date}
              </Text>
            </View>
          ) : null}

          {/* ARTICLE IMAGE */}
          {hasImage ? (
            <Image
              source={{uri: article.image}}
              style={styles.articleImage}
              resizeMode="cover"
            />
          ) : null}

          {/* INTRODUCTION */}
          {typeof article.description === 'string' &&
          article.description.trim() !== '' ? (
            <Text
              style={[
                styles.description,
                {fontFamily: fonts.regular},
              ]}>
              {article.description}
            </Text>
          ) : null}

          {/* ARTICLE SECTIONS */}
          {sections.length > 0 ? (
            sections.map((section, index) => {
              const paragraphs = Array.isArray(section?.paragraphs)
                ? section.paragraphs
                : [];

              return (
                <View
                  key={`section-${index}`}
                  style={styles.sectionContainer}>

                  {section?.title ? (
                    <Text
                      style={[
                        styles.sectionTitle,
                        {fontFamily: fonts.bold},
                      ]}>
                      {section.title}
                    </Text>
                  ) : null}

                  {paragraphs.map((paragraph, paragraphIndex) => (
                    <Text
                      key={`paragraph-${index}-${paragraphIndex}`}
                      style={[
                        styles.paragraph,
                        {fontFamily: fonts.regular},
                      ]}>
                      {typeof paragraph === 'string'
                        ? paragraph
                        : ''}
                    </Text>
                  ))}
                </View>
              );
            })
          ) : (
            content.map((paragraph, index) => (
              <Text
                key={`content-${index}`}
                style={[
                  styles.paragraph,
                  {fontFamily: fonts.regular},
                ]}>
                {typeof paragraph === 'string'
                  ? paragraph
                  : ''}
              </Text>
            ))
          )}

        </View>
      </ScrollView>
    </View>
  );
};

export default ArticleDetailsScreen;

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  scrollContent: {
    paddingHorizontal: moderateScale(17),
    paddingTop: moderateScale(15),
    paddingBottom: moderateScale(25),
  },

  articleCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE3DC',
    padding: moderateScale(16),
  },

  articleTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(27),
    lineHeight: moderateScale(35),
    color: '#38251E',
  },

  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
    marginTop: moderateScale(13),
    marginBottom: moderateScale(15),
  },

  dateText: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(13),
    color: '#75665D',
  },

  articleImage: {
    width: '100%',
    height: moderateScale(195),
    borderRadius: moderateScale(12),
    backgroundColor: '#E8DDD0',
    marginBottom: moderateScale(15),
  },

  description: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(14),
    lineHeight: moderateScale(24),
    color: '#75665D',
    marginBottom: moderateScale(12),
  },

  sectionContainer: {
    marginTop: moderateScale(2),
  },

  sectionTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(17),
    lineHeight: moderateScale(24),
    color: '#38251E',
    marginBottom: moderateScale(12),
  },

  paragraph: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(14),
    lineHeight: moderateScale(24),
    color: '#75665D',
    marginBottom: moderateScale(12),
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(14),
    color: theme.colors.text,
  },
}));






















// import React from 'react';

// import {
//   View,
//   Text,
//   ScrollView,
//   Image,
// } from 'react-native';

// import {useTranslation} from 'react-i18next';

// import {CalendarDays} from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// import ScreenHeader from '../../components/common/ScreenHeader';

// const ArticleDetailsScreen = ({navigation, route}) => {
//   const {t} = useTranslation();
//   const fonts = useAppFonts();

//   const article = route.params?.article;

//   if (!article) {
//     return (
//       <View style={styles.container}>
//         <ScreenHeader
//           title={t('articles.detailsTitle')}
//           navigation={navigation}
//         />

//         <View style={styles.emptyContainer}>
//           <Text
//             style={[
//               styles.emptyText,
//               {fontFamily: fonts.regular},
//             ]}>
//             {t('articles.informationUnavailable')}
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <ScreenHeader
//         title={t('articles.detailsTitle')}
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}>

//         <View style={styles.articleCard}>

//           {/* ARTICLE TITLE */}
//           <Text
//             style={[
//               styles.articleTitle,
//               {fontFamily: fonts.bold},
//             ]}>
//             {article.title}
//           </Text>

//           {/* PUBLICATION DATE */}
//           <View style={styles.dateContainer}>
//             <CalendarDays
//               size={moderateScale(15)}
//               color="#A45B25"
//               strokeWidth={1.8}
//             />

//             <Text
//               style={[
//                 styles.dateText,
//                 {fontFamily: fonts.regular},
//               ]}>
//               {article.date}
//             </Text>
//           </View>

//           {/* ARTICLE IMAGE */}
//           {article.image && (
//             <Image
//               source={{uri: article.image}}
//               style={styles.articleImage}
//               resizeMode="cover"
//             />
//           )}

//           {/* INTRODUCTION */}
//           {article.description ? (
//             <Text
//               style={[
//                 styles.description,
//                 {fontFamily: fonts.regular},
//               ]}>
//               {article.description}
//             </Text>
//           ) : null}

//           {/* ARTICLE SECTIONS */}
//           {article.sections?.length > 0 ? (
//             article.sections.map((section, index) => (
//               <View
//                 key={`section-${index}`}
//                 style={styles.sectionContainer}>

//                 {section.title ? (
//                   <Text
//                     style={[
//                       styles.sectionTitle,
//                       {fontFamily: fonts.bold},
//                     ]}>
//                     {section.title}
//                   </Text>
//                 ) : null}

//                 {section.paragraphs?.map(
//                   (paragraph, paragraphIndex) => (
//                     <Text
//                       key={`paragraph-${index}-${paragraphIndex}`}
//                       style={[
//                         styles.paragraph,
//                         {fontFamily: fonts.regular},
//                       ]}>
//                       {paragraph}
//                     </Text>
//                   ),
//                 )}
//               </View>
//             ))
//           ) : (
//             (article.content || []).map(
//               (paragraph, index) => (
//                 <Text
//                   key={`content-${index}`}
//                   style={[
//                     styles.paragraph,
//                     {fontFamily: fonts.regular},
//                   ]}>
//                   {paragraph}
//                 </Text>
//               ),
//             )
//           )}

//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default ArticleDetailsScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   scrollContent: {
//     paddingHorizontal: moderateScale(17),
//     paddingTop: moderateScale(15),
//     paddingBottom: moderateScale(25),
//   },

//   articleCard: {
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#EAE3DC',
//     padding: moderateScale(16),
//   },

//   articleTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(27),
//     lineHeight: moderateScale(35),
//     color: '#38251E',
//   },

//   dateContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(8),
//     marginTop: moderateScale(13),
//     marginBottom: moderateScale(15),
//   },

//   dateText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(13),
//     color: '#75665D',
//   },

//   articleImage: {
//     width: '100%',
//     height: moderateScale(195),
//     borderRadius: moderateScale(12),
//     backgroundColor: '#E8DDD0',
//     marginBottom: moderateScale(15),
//   },

//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(24),
//     color: '#75665D',
//     marginBottom: moderateScale(12),
//   },

//   sectionContainer: {
//     marginTop: moderateScale(2),
//   },

//   sectionTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(17),
//     lineHeight: moderateScale(24),
//     color: '#38251E',
//     marginBottom: moderateScale(12),
//   },

//   paragraph: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(24),
//     color: '#75665D',
//     marginBottom: moderateScale(12),
//   },

//   emptyContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   emptyText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },
// }));

// import React from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   Image,
// } from 'react-native';

// import {CalendarDays} from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import ScreenHeader from '../../components/common/ScreenHeader';

// const ArticleDetailsScreen = ({navigation, route}) => {
//   const article = route.params?.article;

//   if (!article) {
//     return (
//       <View style={styles.container}>
//         <ScreenHeader
//           title="Article Details"
//           navigation={navigation}
//         />

//         <View style={styles.emptyContainer}>
//           <Text style={styles.emptyText}>
//             Article information is unavailable.
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <ScreenHeader
//         title="Article Details"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}>

//         <View style={styles.articleCard}>

//           {/* ARTICLE TITLE */}
//           <Text style={styles.articleTitle}>
//             {article.title}
//           </Text>

//           {/* PUBLICATION DATE */}
//           <View style={styles.dateContainer}>
//             <CalendarDays
//               size={moderateScale(15)}
//               color="#A45B25"
//               strokeWidth={1.8}
//             />

//             <Text style={styles.dateText}>
//               {article.date}
//             </Text>
//           </View>

//           {/* ARTICLE IMAGE */}
//           {article.image && (
//             <Image
//               source={{uri: article.image}}
//               style={styles.articleImage}
//               resizeMode="cover"
//             />
//           )}

//           {/* INTRODUCTION */}
//           {article.description ? (
//             <Text style={styles.description}>
//               {article.description}
//             </Text>
//           ) : null}

//           {/* ARTICLE SECTIONS */}
//           {article.sections?.length > 0 ? (
//             article.sections.map((section, index) => (
//               <View
//                 key={`section-${index}`}
//                 style={styles.sectionContainer}>

//                 {section.title ? (
//                   <Text style={styles.sectionTitle}>
//                     {section.title}
//                   </Text>
//                 ) : null}

//                 {section.paragraphs?.map(
//                   (paragraph, paragraphIndex) => (
//                     <Text
//                       key={`paragraph-${index}-${paragraphIndex}`}
//                       style={styles.paragraph}>
//                       {paragraph}
//                     </Text>
//                   ),
//                 )}
//               </View>
//             ))
//           ) : (
//             (article.content || []).map(
//               (paragraph, index) => (
//                 <Text
//                   key={`content-${index}`}
//                   style={styles.paragraph}>
//                   {paragraph}
//                 </Text>
//               ),
//             )
//           )}

//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default ArticleDetailsScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   scrollContent: {
//     paddingHorizontal: moderateScale(17),
//     paddingTop: moderateScale(15),
//     paddingBottom: moderateScale(25),
//   },

//   articleCard: {
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#EAE3DC',
//     padding: moderateScale(16),
//   },

//   articleTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(27),
//     lineHeight: moderateScale(35),
//     color: '#38251E',
//   },

//   dateContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(8),
//     marginTop: moderateScale(13),
//     marginBottom: moderateScale(15),
//   },

//   dateText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(13),
//     color: '#75665D',
//   },

//   articleImage: {
//     width: '100%',
//     height: moderateScale(195),
//     borderRadius: moderateScale(12),
//     backgroundColor: '#E8DDD0',
//     marginBottom: moderateScale(15),
//   },

//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(24),
//     color: '#75665D',
//     marginBottom: moderateScale(12),
//   },

//   sectionContainer: {
//     marginTop: moderateScale(2),
//   },

//   sectionTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(17),
//     lineHeight: moderateScale(24),
//     color: '#38251E',
//     marginBottom: moderateScale(12),
//   },

//   paragraph: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(24),
//     color: '#75665D',
//     marginBottom: moderateScale(12),
//   },

//   emptyContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   emptyText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },
// }));



















// import React from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   Image,
// } from 'react-native';

// import {CalendarDays} from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import ScreenHeader from '../../components/common/ScreenHeader';

// const ArticleDetailsScreen = ({navigation, route}) => {
//   const article = route.params?.article;

//   if (!article) {
//     return (
//       <View style={styles.container}>
//         <ScreenHeader
//           title="Article Details"
//           navigation={navigation}
//         />

//         <View style={styles.emptyContainer}>
//           <Text style={styles.emptyText}>
//             Article information is unavailable.
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <ScreenHeader
//         title="Article Details"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}>

//         <View style={styles.articleCard}>

//           {/* ARTICLE TITLE */}

//           <Text style={styles.articleTitle}>
//             {article.title}
//           </Text>

//           {/* PUBLICATION DATE */}

//           <View style={styles.dateContainer}>
//             <CalendarDays
//               size={moderateScale(15)}
//               color="#A45B25"
//               strokeWidth={1.8}
//             />

//             <Text style={styles.dateText}>
//               {article.date}
//             </Text>
//           </View>

//           {/* ARTICLE IMAGE */}

//           {article.image && (
//             <Image
//               source={{uri: article.image}}
//               style={styles.articleImage}
//               resizeMode="cover"
//             />
//           )}

//           {/* INTRODUCTION */}

//           {article.description ? (
//             <Text style={styles.description}>
//               {article.description}
//             </Text>
//           ) : null}

//           {/* ARTICLE SECTIONS */}

//           {article.sections?.length > 0 ? (
//             article.sections.map((section, index) => (
//               <View
//                 key={`section-${index}`}
//                 style={styles.sectionContainer}>

//                 {section.title ? (
//                   <Text style={styles.sectionTitle}>
//                     {section.title}
//                   </Text>
//                 ) : null}

//                 {section.paragraphs?.map(
//                   (paragraph, paragraphIndex) => (
//                     <Text
//                       key={`paragraph-${index}-${paragraphIndex}`}
//                       style={styles.paragraph}>
//                       {paragraph}
//                     </Text>
//                   ),
//                 )}
//               </View>
//             ))
//           ) : (
//             (article.content || []).map(
//               (paragraph, index) => (
//                 <Text
//                   key={`content-${index}`}
//                   style={styles.paragraph}>
//                   {paragraph}
//                 </Text>
//               ),
//             )
//           )}

//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default ArticleDetailsScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   scrollContent: {
//     paddingHorizontal: moderateScale(17),
//     paddingTop: moderateScale(15),
//     paddingBottom: moderateScale(25),
//   },

//   articleCard: {
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#EAE3DC',
//     padding: moderateScale(16),
//   },

//   articleTitle: {
//     fontSize: fontSize(27),
//     lineHeight: moderateScale(35),
//     fontWeight: '700',
//     color: '#38251E',
//   },

//   dateContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(8),
//     marginTop: moderateScale(13),
//     marginBottom: moderateScale(15),
//   },

//   dateText: {
//     fontSize: fontSize(13),
//     color: '#75665D',
//   },

//   articleImage: {
//     width: '100%',
//     height: moderateScale(195),
//     borderRadius: moderateScale(12),
//     backgroundColor: '#E8DDD0',
//     marginBottom: moderateScale(15),
//   },

//   description: {
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(24),
//     color: '#75665D',
//     marginBottom: moderateScale(12),
//   },

//   sectionContainer: {
//     marginTop: moderateScale(2),
//   },

//   sectionTitle: {
//     fontSize: fontSize(17),
//     lineHeight: moderateScale(24),
//     fontWeight: '700',
//     color: '#38251E',
//     marginBottom: moderateScale(12),
//   },

//   paragraph: {
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(24),
//     color: '#75665D',
//     marginBottom: moderateScale(12),
//   },

//   emptyContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   emptyText: {
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },
// }));
