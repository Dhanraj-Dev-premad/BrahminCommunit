
import React from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const HomeArticlesSection = ({
  articles = [],
  onArticlePress,
  onViewAll,
}) => {
  const fonts = useAppFonts();
  const {t} = useTranslation();

  return (
    <View style={styles.container}>

      {/* Section Heading */}
      <Text style={[styles.heading, {fontFamily: fonts.bold}]}>
        {t('home.articles')}
      </Text>

      {/* Article Cards */}
      {articles.map(item => {

        const imageSource =
          typeof item.image === 'string'
            ? {uri: item.image}
            : item.image;

        return (
          <Pressable
            key={item.id}
            style={styles.articleCard}
            onPress={() => onArticlePress?.(item)}>

            {/* Article Image */}
            {imageSource && (
              <Image
                source={imageSource}
                style={styles.articleImage}
                resizeMode="cover"
              />
            )}

            {/* Article Information */}
            <View style={styles.articleInfo}>

              {/* Category */}
              <Text
                style={[
                  styles.category,
                  {fontFamily: fonts.bold},
                ]}>
                {item.category}
              </Text>

              {/* Date */}
              <Text
                style={[
                  styles.date,
                  {fontFamily: fonts.regular},
                ]}>
                {item.date}
              </Text>

              {/* Title */}
              <Text
                style={[
                  styles.title,
                  {fontFamily: fonts.bold},
                ]}>
                {item.title}
              </Text>

              {/* Description */}
              <Text
                style={[
                  styles.description,
                  {fontFamily: fonts.regular},
                ]}>
                {item.description}
              </Text>

            </View>

          </Pressable>
        );
      })}

    </View>
  );
};

export default HomeArticlesSection;

const styles = StyleSheet.create(theme => ({

  container: {
    marginTop: moderateScale(25),
    paddingHorizontal: moderateScale(10),
  },

  heading: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(20),
    color: '#38251E',
    marginBottom: moderateScale(10),
  },

  articleCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE3DC',
    marginBottom: moderateScale(17),
    overflow: 'hidden',
  },

  articleImage: {
    width: '100%',
    height: moderateScale(145),
    backgroundColor: '#E8DDD0',
  },

  articleInfo: {
    paddingHorizontal: moderateScale(13),
    paddingVertical: moderateScale(12),
  },

  category: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(10),
    color: '#700F18',
    letterSpacing: moderateScale(1),
    marginBottom: moderateScale(5),
  },

  date: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(11),
    color: '#75665D',
    marginBottom: moderateScale(7),
  },

  title: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(19),
    lineHeight: moderateScale(24),
    color: '#38251E',
    marginBottom: moderateScale(6),
  },

  description: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(13),
    lineHeight: moderateScale(19),
    color: '#75665D',
  },

  viewAllButton: {
    alignSelf: 'center',
    backgroundColor: '#61230F',
    minWidth: moderateScale(112),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: moderateScale(20),
    paddingVertical: moderateScale(10),
  },

  viewAllText: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(13),
    color: '#FFFFFF',
  },

}));























// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   Pressable,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';


// const HomeArticlesSection = ({
//   articles = [],
//   onArticlePress,
//   onViewAll,
// }) => {

//   return (
//     <View style={styles.container}>

//       {/* Section Heading */}
//       <Text style={styles.heading}>
//         Articles
//       </Text>


//       {/* Article Cards */}
//       {articles.map(item => {

//         const imageSource =
//           typeof item.image === 'string'
//             ? {uri: item.image}
//             : item.image;

//         return (
//           <Pressable
//             key={item.id}
//             style={styles.articleCard}
//             onPress={() => onArticlePress?.(item)}>

//             {/* Article Image */}
//             {imageSource && (
//               <Image
//                 source={imageSource}
//                 style={styles.articleImage}
//                 resizeMode="cover"
//               />
//             )}

//             {/* Article Information */}
//             <View style={styles.articleInfo}>

//               {/* Category */}
//               <Text style={styles.category}>
//                 {item.category}
//               </Text>

//               {/* Date */}
//               <Text style={styles.date}>
//                 {item.date}
//               </Text>

//               {/* Title */}
//               <Text style={styles.title}>
//                 {item.title}
//               </Text>

//               {/* Description */}
//               <Text style={styles.description}>
//                 {item.description}
//               </Text>

//             </View>

//           </Pressable>
//         );
//       })}



//     </View>
//   );
// };

// export default HomeArticlesSection;


// const styles = StyleSheet.create(theme => ({

//   container: {
//     marginTop: moderateScale(25),
//     paddingHorizontal: moderateScale(10),
//   },

//   heading: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(20),
//     color: '#38251E',
//     marginBottom: moderateScale(10),
//   },

//   articleCard: {
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#EAE3DC',
//     marginBottom: moderateScale(17),
//     overflow: 'hidden',
//   },

//   articleImage: {
//     width: '100%',
//     height: moderateScale(145),
//     backgroundColor: '#E8DDD0',
//   },

//   articleInfo: {
//     paddingHorizontal: moderateScale(13),
//     paddingVertical: moderateScale(12),
//   },

//   category: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(10),
//     color: '#700F18',
//     letterSpacing: moderateScale(1),
//     marginBottom: moderateScale(5),
//   },

//   date: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(11),
//     color: '#75665D',
//     marginBottom: moderateScale(7),
//   },

//   title: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(19),
//     lineHeight: moderateScale(24),
//     color: '#38251E',
//     marginBottom: moderateScale(6),
//   },

//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(13),
//     lineHeight: moderateScale(19),
//     color: '#75665D',
//   },

//   viewAllButton: {
//     alignSelf: 'center',
//     backgroundColor: '#61230F',
//     minWidth: moderateScale(112),
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: moderateScale(20),
//     paddingVertical: moderateScale(10),
//   },

//   viewAllText: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(13),
//     color: '#FFFFFF',
//   },

// }));