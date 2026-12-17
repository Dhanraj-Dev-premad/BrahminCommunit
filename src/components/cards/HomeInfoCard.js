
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
  fontSize,
  spacing,
  moderateScale,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const HomeInfoCard = ({
  date,
  title,
  description,
  image,
  imageSource,
  important = false,
  onPress,
}) => {
  const fonts = useAppFonts();
  const {t} = useTranslation();

  const eventImageSource =
    imageSource ||
    (typeof image === 'string' ? {uri: image} : image);

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      android_ripple={{color: '#F4DEC0'}}
      style={({pressed}) => [
        styles.card,
        important && styles.importantCard,
        pressed && styles.pressed,
      ]}>

      {/* Event Image */}
      {eventImageSource && (
        <Image
          source={eventImageSource}
          style={styles.eventImage}
          resizeMode="cover"
        />
      )}

      {/* Card Header */}
      <View style={styles.header}>
        <Text style={[styles.date, {fontFamily: fonts.bold}]}>
          {date}
        </Text>

        {important && (
          <View style={styles.importantBadge}>
            <Text style={[styles.importantText, {fontFamily: fonts.bold}]}>
              {t('common.important')}
            </Text>
          </View>
        )}
      </View>

      {/* Title */}
      <Text style={[styles.title, {fontFamily: fonts.bold}]}>
        {title}
      </Text>

      {/* Description - Maximum 4 Lines */}
      <Text
        numberOfLines={4}
        ellipsizeMode="tail"
        style={[styles.description, {fontFamily: fonts.regular}]}>
        {description}
      </Text>

    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({

  card: {
    width: '100%',
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: moderateScale(3),
    padding: spacing(1.5),
    marginBottom: spacing(1.5),
    overflow: 'hidden',
  },

  importantCard: {
    backgroundColor: '#FFF9EB',
  },

  pressed: {
    opacity: 0.8,
  },

  eventImage: {
    width: '100%',
    height: moderateScale(150),
    borderRadius: moderateScale(3),
    marginBottom: spacing(1.5),
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing(0.8),
    marginBottom: spacing(0.8),
  },

  date: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(11),
  },

  importantBadge: {
    backgroundColor: '#FFF0D2',
    paddingHorizontal: spacing(1),
    paddingVertical: spacing(0.4),
    borderRadius: moderateScale(12),
  },

  importantText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(10),
  },

  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(15),
    marginBottom: spacing(0.6),
  },

  description: {
    color: theme.colors.text,
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(12),
    lineHeight: fontSize(18),
    opacity: 0.75,
  },

}));

export default HomeInfoCard;













// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {useTranslation} from 'react-i18next';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   fontSize,
//   spacing,
//   moderateScale,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// const HomeInfoCard = ({
//   date,
//   title,
//   description,
//   important = false,
//   onPress,
// }) => {
//   const fonts = useAppFonts();
//   const {t} = useTranslation();

//   return (
//     <Pressable
//       onPress={onPress}
//       disabled={!onPress}
//       android_ripple={{color: '#F4DEC0'}}
//       style={({pressed}) => [
//         styles.card,
//         important && styles.importantCard,
//         pressed && styles.pressed,
//       ]}>

//       {/* Card Header */}
//       <View style={styles.header}>

//         <Text style={[styles.date, {fontFamily: fonts.bold}]}>
//           {date}
//         </Text>

//         {important && (
//           <View style={styles.importantBadge}>
//             <Text style={[styles.importantText, {fontFamily: fonts.bold}]}>
//               {t('common.important')}
//             </Text>
//           </View>
//         )}

//       </View>

//       {/* Title */}
//       <Text style={[styles.title, {fontFamily: fonts.bold}]}>
//         {title}
//       </Text>

//       {/* Description */}
//       <Text style={[styles.description, {fontFamily: fonts.regular}]}>
//         {description}
//       </Text>

//     </Pressable>
//   );
// };

// const styles = StyleSheet.create(theme => ({

//   card: {
//     width: '100%',
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     borderRadius: moderateScale(3),
//     padding: spacing(1.5),
//     marginBottom: spacing(1.5),
//     overflow: 'hidden',
//   },

//   importantCard: {
//     backgroundColor: '#FFF9EB',
//   },

//   pressed: {
//     opacity: 0.8,
//   },

//   // Card Header
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     flexWrap: 'wrap',
//     gap: spacing(0.8),
//     marginBottom: spacing(0.8),
//   },

//   date: {
//     color: theme.colors.primary,
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(11),
//   },

//   // Important Badge
//   importantBadge: {
//     backgroundColor: '#FFF0D2',
//     paddingHorizontal: spacing(1),
//     paddingVertical: spacing(0.4),
//     borderRadius: moderateScale(12),
//   },

//   importantText: {
//     color: theme.colors.primary,
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(10),
//   },

//   // Title
//   title: {
//     color: theme.colors.text,
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(15),
//     marginBottom: spacing(0.6),
//   },

//   // Description
//   description: {
//     color: theme.colors.text,
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     lineHeight: fontSize(18),
//     opacity: 0.75,
//   },

// }));

// export default HomeInfoCard;




















// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   fontSize,
//   spacing,
//   moderateScale,
// } from '../../hooks/responsive';

// const HomeInfoCard = ({
//   date,
//   title,
//   description,
//   important = false,
//   onPress,
// }) => {
//   return (
//     <Pressable
//       onPress={onPress}
//       disabled={!onPress}
//       android_ripple={{color: '#F4DEC0'}}
//       style={({pressed}) => [
//         styles.card,
//         important && styles.importantCard,
//         pressed && styles.pressed,
//       ]}>

//       {/* Card Header */}
//       <View style={styles.header}>

//         <Text style={styles.date}>
//           {date}
//         </Text>

//         {important && (
//           <View style={styles.importantBadge}>
//             <Text style={styles.importantText}>
//               Important
//             </Text>
//           </View>
//         )}

//       </View>

//       {/* Title */}
//       <Text style={styles.title}>
//         {title}
//       </Text>

//       {/* Description */}
//       <Text style={styles.description}>
//         {description}
//       </Text>

//     </Pressable>
//   );
// };

// const styles = StyleSheet.create(theme => ({

//   card: {
//     width: '100%',
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     borderRadius: moderateScale(3),
//     padding: spacing(1.5),
//     marginBottom: spacing(1.5),
//     overflow: 'hidden',
//   },

//   importantCard: {
//     backgroundColor: '#FFF9EB',
//   },

//   pressed: {
//     opacity: 0.8,
//   },

//   // Card Header
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     flexWrap: 'wrap',
//     gap: spacing(0.8),
//     marginBottom: spacing(0.8),
//   },

//   date: {
//     color: theme.colors.primary,
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(11),
//   },

//   // Important Badge
//   importantBadge: {
//     backgroundColor: '#FFF0D2',
//     paddingHorizontal: spacing(1),
//     paddingVertical: spacing(0.4),
//     borderRadius: moderateScale(12),
//   },

//   importantText: {
//     color: theme.colors.primary,
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(10),
//   },

//   // Title
//   title: {
//     color: theme.colors.text,
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(15),
//     marginBottom: spacing(0.6),
//   },

//   // Description
//   description: {
//     color: theme.colors.text,
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     lineHeight: fontSize(18),
//     opacity: 0.75,
//   },

// }));

// export default HomeInfoCard;
