
import React from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {CalendarDays} from 'lucide-react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const HomeArticleCard = ({
  imageSource,
  category,
  date,
  title,
  description,
  onPress,
}) => {
  const fonts = useAppFonts();
  const {t} = useTranslation();

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      android_ripple={{color: '#EEEEEE'}}>

      {imageSource ? (
        <Image
          source={imageSource}
          style={styles.image}
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text
            style={[
              styles.placeholderText,
              {fontFamily: fonts.regular},
            ]}>
            {t('articles.articleImage')}
          </Text>
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.metaRow}>
          <Text
            style={[
              styles.category,
              {fontFamily: fonts.bold},
            ]}>
            {category}
          </Text>

          <View style={styles.dateContainer}>
            <CalendarDays
              size={moderateScale(13)}
              color="#777777"
            />

            <Text
              style={[
                styles.date,
                {fontFamily: fonts.regular},
              ]}>
              {date}
            </Text>
          </View>
        </View>

        <Text
          style={[
            styles.title,
            {fontFamily: fonts.bold},
          ]}
          numberOfLines={2}>
          {title}
        </Text>

        <Text
          style={[
            styles.description,
            {fontFamily: fonts.regular},
          ]}
          numberOfLines={3}>
          {description}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({

  card: {
    backgroundColor: theme.colors.card,
    borderRadius: moderateScale(12),
    overflow: 'hidden',
    marginBottom: spacing(3),
    borderWidth: 1,
    borderColor: theme.colors.border,
  },

  image: {
    width: '100%',
    height: moderateScale(165),
    resizeMode: 'cover',
  },

  imagePlaceholder: {
    width: '100%',
    height: moderateScale(165),
    backgroundColor: theme.colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  placeholderText: {
    fontSize: fontSize(13),
    color: theme.colors.text,
  },

  content: {
    padding: spacing(3),
  },

  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing(2),
  },

  category: {
    color: theme.colors.primary,
    fontSize: fontSize(11),
    textTransform: 'uppercase',
  },

  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1),
  },

  date: {
    color: '#777777',
    fontSize: fontSize(11),
  },

  title: {
    color: theme.colors.text,
    fontSize: fontSize(16),
    marginBottom: spacing(2),
  },

  description: {
    color: theme.colors.text,
    opacity: 0.7,
    fontSize: fontSize(13),
    lineHeight: moderateScale(20),
  },

}));

export default HomeArticleCard;














// import React from 'react';
// import {
//   View,
//   Text,
//   Image,
//   Pressable,
//   StyleSheet,
// } from 'react-native';
// import { CalendarDays } from 'lucide-react-native';
// import { moderateScale, fontSize, spacing } from '../../hooks/responsive';

// const HomeArticleCard = ({
//   imageSource,
//   category,
//   date,
//   title,
//   description,
//   onPress,
// }) => {
//   return (
//     <Pressable
//       style={styles.card}
//       onPress={onPress}
//       android_ripple={{ color: '#EEEEEE' }}
//     >
//       {imageSource ? (
//         <Image source={imageSource} style={styles.image} />
//       ) : (
//         <View style={styles.imagePlaceholder}>
//           <Text style={styles.placeholderText}>Article Image</Text>
//         </View>
//       )}

//       <View style={styles.content}>
//         <View style={styles.metaRow}>
//           <Text style={styles.category}>{category}</Text>

//           <View style={styles.dateContainer}>
//             <CalendarDays
//               size={moderateScale(13)}
//               color="#777777"
//             />
//             <Text style={styles.date}>{date}</Text>
//           </View>
//         </View>

//         <Text style={styles.title} numberOfLines={2}>
//           {title}
//         </Text>

//         <Text style={styles.description} numberOfLines={3}>
//           {description}
//         </Text>
//       </View>
//     </Pressable>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   card: {
//     backgroundColor: theme.colors.card,
//     borderRadius: moderateScale(12),
//     overflow: 'hidden',
//     marginBottom: spacing(3),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//   },

//   image: {
//     width: '100%',
//     height: moderateScale(165),
//     resizeMode: 'cover',
//   },

//   imagePlaceholder: {
//     width: '100%',
//     height: moderateScale(165),
//     backgroundColor: theme.colors.secondary,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   placeholderText: {
//     fontSize: fontSize(13),
//     color: theme.colors.text,
//   },

//   content: {
//     padding: spacing(3),
//   },

//   metaRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: spacing(2),
//   },

//   category: {
//     color: theme.colors.primary,
//     fontSize: fontSize(11),
//     fontWeight: '700',
//     textTransform: 'uppercase',
//   },

//   dateContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1),
//   },

//   date: {
//     color: '#777777',
//     fontSize: fontSize(11),
//   },

//   title: {
//     color: theme.colors.text,
//     fontSize: fontSize(16),
//     fontWeight: '700',
//     marginBottom: spacing(2),
//   },

//   description: {
//     color: theme.colors.text,
//     opacity: 0.7,
//     fontSize: fontSize(13),
//     lineHeight: moderateScale(20),
//   },
// }));

// export default HomeArticleCard;
