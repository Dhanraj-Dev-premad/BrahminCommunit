
import React from 'react';

import {
  View,
  Text,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {StyleSheet} from 'react-native-unistyles';

import {
  CalendarDays,
} from 'lucide-react-native';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const AnnouncementCard = ({
  title,
  date,
  description,
  icon: Icon,
  important = false,
}) => {
  const fonts = useAppFonts();
  const {t} = useTranslation();

  return (
    <View style={styles.announcementCard}>

      {/* Announcement Icon */}
      <View style={styles.iconContainer}>
        {Icon && (
          <Icon
            size={moderateScale(21)}
            color={styles.icon.color}
            strokeWidth={1.8}
          />
        )}
      </View>

      {/* Announcement Information */}
      <View style={styles.announcementContent}>

        {/* Important Badge */}
        {important && (
          <View style={styles.importantBadge}>
            <Text
              style={[
                styles.importantText,
                {fontFamily: fonts.semiBold},
              ]}>
              {t('common.important')}
            </Text>
          </View>
        )}

        {/* Title */}
        <Text
          style={[
            styles.announcementTitle,
            {fontFamily: fonts.bold},
          ]}>
          {title}
        </Text>

        {/* Date */}
        <View style={styles.dateContainer}>
          <CalendarDays
            size={moderateScale(13)}
            color={styles.icon.color}
            strokeWidth={1.8}
          />

          <Text
            style={[
              styles.dateText,
              {fontFamily: fonts.regular},
            ]}>
            {date}
          </Text>
        </View>

        {/* Description */}
        <Text
          style={[
            styles.description,
            {fontFamily: fonts.regular},
          ]}>
          {description}
        </Text>

      </View>

    </View>
  );
};

const styles = StyleSheet.create(theme => ({

  announcementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: spacing(1.6),
    marginBottom: spacing(1.7),
    minWidth: 0,
    borderRadius: moderateScale(3),
    overflow: 'hidden',
  },

  icon: {
    color: '#B87528',
  },

  iconContainer: {
    width: moderateScale(45),
    height: moderateScale(45),
    borderRadius: moderateScale(11),
    backgroundColor: theme.colors.secondary,
    borderWidth: 1,
    borderColor: theme.colors.isFocused,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing(1.7),
    flexShrink: 0,
  },

  announcementContent: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },

  importantBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#C83232',
    paddingHorizontal: spacing(1),
    paddingVertical: spacing(0.35),
    borderRadius: moderateScale(5),
    marginBottom: spacing(0.5),
  },

  importantText: {
    color: '#FFFFFF',
    fontSize: fontSize(10),
  },

  announcementTitle: {
    color: theme.colors.text,
    fontSize: fontSize(14),
    marginBottom: spacing(0.6),
  },

  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(0.6),
    marginBottom: spacing(0.6),
  },

  dateText: {
    color: theme.colors.text,
    fontSize: fontSize(11),
    opacity: 0.8,
  },

  description: {
    color: theme.colors.text,
    fontSize: fontSize(12),
    lineHeight: fontSize(17),
    opacity: 0.75,
  },

}));

export default AnnouncementCard;











// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {useTranslation} from 'react-i18next';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   CalendarDays,
//   ChevronRight,
// } from 'lucide-react-native';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// const AnnouncementCard = ({
//   title,
//   date,
//   description,
//   icon: Icon,
//   important = false,
//   onPress,
// }) => {
//   const fonts = useAppFonts();
//   const {t} = useTranslation();

//   return (
//     <Pressable
//       style={styles.announcementCard}
//       onPress={onPress}
//       android_ripple={{color: '#F4DEC0'}}>

//       {/* Announcement Icon */}
//       <View style={styles.iconContainer}>
//         {Icon && (
//           <Icon
//             size={moderateScale(21)}
//             color={styles.icon.color}
//             strokeWidth={1.8}
//           />
//         )}
//       </View>

//       {/* Announcement Information */}
//       <View style={styles.announcementContent}>

//         {/* Important Badge */}
//         {important && (
//           <View style={styles.importantBadge}>
//             <Text
//               style={[
//                 styles.importantText,
//                 {fontFamily: fonts.semiBold},
//               ]}>
//               {t('common.important')}
//             </Text>
//           </View>
//         )}

//         {/* Title */}
//         <Text
//           style={[
//             styles.announcementTitle,
//             {fontFamily: fonts.bold},
//           ]}>
//           {title}
//         </Text>

//         {/* Date */}
//         <View style={styles.dateContainer}>
//           <CalendarDays
//             size={moderateScale(13)}
//             color={styles.icon.color}
//             strokeWidth={1.8}
//           />

//           <Text
//             style={[
//               styles.dateText,
//               {fontFamily: fonts.regular},
//             ]}>
//             {date}
//           </Text>
//         </View>

//         {/* Description */}
//         <Text
//           style={[
//             styles.description,
//             {fontFamily: fonts.regular},
//           ]}>
//           {description}
//         </Text>

//       </View>

//       {/* Right Arrow */}
//       <View style={styles.arrowContainer}>
//         <ChevronRight
//           size={moderateScale(21)}
//           color={styles.arrow.color}
//           strokeWidth={1.8}
//         />
//       </View>

//     </Pressable>
//   );
// };

// const styles = StyleSheet.create(theme => ({

//   announcementCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.6),
//     marginBottom: spacing(1.7),
//     minWidth: 0,
//     borderRadius: moderateScale(3),
//     overflow: 'hidden',
//   },

//   icon: {
//     color: '#B87528',
//   },

//   arrow: {
//     color: theme.colors.text,
//   },

//   iconContainer: {
//     width: moderateScale(45),
//     height: moderateScale(45),
//     borderRadius: moderateScale(11),
//     backgroundColor: theme.colors.secondary,
//     borderWidth: 1,
//     borderColor: theme.colors.isFocused,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: spacing(1.7),
//     flexShrink: 0,
//   },

//   announcementContent: {
//     flex: 1,
//     minWidth: 0,
//     justifyContent: 'center',
//   },

//   importantBadge: {
//     alignSelf: 'flex-start',
//     backgroundColor: '#C83232',
//     paddingHorizontal: spacing(1),
//     paddingVertical: spacing(0.35),
//     borderRadius: moderateScale(5),
//     marginBottom: spacing(0.5),
//   },

//   importantText: {
//     color: '#FFFFFF',
//     fontSize: fontSize(10),
//   },

//   announcementTitle: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//     marginBottom: spacing(0.6),
//   },

//   dateContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(0.6),
//     marginBottom: spacing(0.6),
//   },

//   dateText: {
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     opacity: 0.8,
//   },

//   description: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: fontSize(17),
//     opacity: 0.75,
//   },

//   arrowContainer: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginLeft: spacing(0.7),
//     flexShrink: 0,
//   },

// }));

// export default AnnouncementCard;

















// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   CalendarDays,
//   ChevronRight,
// } from 'lucide-react-native';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const AnnouncementCard = ({
//   title,
//   date,
//   description,
//   icon: Icon,
//   important = false,
//   onPress,
// }) => {
//   return (
//     <Pressable
//       style={styles.announcementCard}
//       onPress={onPress}
//       android_ripple={{color: '#F4DEC0'}}>

//       {/* Announcement Icon */}
//       <View style={styles.iconContainer}>
//         {Icon && (
//           <Icon
//             size={moderateScale(21)}
//             color={styles.icon.color}
//             strokeWidth={1.8}
//           />
//         )}
//       </View>

//       {/* Announcement Information */}
//       <View style={styles.announcementContent}>

//         {/* Important Badge */}
//         {important && (
//           <View style={styles.importantBadge}>
//             <Text style={styles.importantText}>
//               Important
//             </Text>
//           </View>
//         )}

//         {/* Title */}
//         <Text style={styles.announcementTitle}>
//           {title}
//         </Text>

//         {/* Date */}
//         <View style={styles.dateContainer}>
//           <CalendarDays
//             size={moderateScale(13)}
//             color={styles.icon.color}
//             strokeWidth={1.8}
//           />

//           <Text style={styles.dateText}>
//             {date}
//           </Text>
//         </View>

//         {/* Description */}
//         <Text style={styles.description}>
//           {description}
//         </Text>

//       </View>

//       {/* Right Arrow */}
//       <View style={styles.arrowContainer}>
//         <ChevronRight
//           size={moderateScale(21)}
//           color={styles.arrow.color}
//           strokeWidth={1.8}
//         />
//       </View>

//     </Pressable>
//   );
// };

// // Styles
// const styles = StyleSheet.create(theme => ({

//   announcementCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.6),
//     marginBottom: spacing(1.7),
//     minWidth: 0,
//     borderRadius: moderateScale(3),
//     overflow: 'hidden',
//   },

//   icon: {
//     color: '#B87528',
//   },

//   arrow: {
//     color: theme.colors.text,
//   },

//   // Icon Container
//   iconContainer: {
//     width: moderateScale(45),
//     height: moderateScale(45),
//     borderRadius: moderateScale(11),
//     backgroundColor: theme.colors.secondary,
//     borderWidth: 1,
//     borderColor: theme.colors.isFocused,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: spacing(1.7),
//     flexShrink: 0,
//   },

//   // Content
//   announcementContent: {
//     flex: 1,
//     minWidth: 0,
//     justifyContent: 'center',
//   },

//   // Important Badge
//   importantBadge: {
//     alignSelf: 'flex-start',
//     backgroundColor: '#C83232',
//     paddingHorizontal: spacing(1),
//     paddingVertical: spacing(0.35),
//     borderRadius: moderateScale(5),
//     marginBottom: spacing(0.5),
//   },

//   importantText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: '#FFFFFF',
//     fontSize: fontSize(10),
//   },

//   // Title
//   announcementTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//     marginBottom: spacing(0.6),
//   },

//   // Date
//   dateContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(0.6),
//     marginBottom: spacing(0.6),
//   },

//   dateText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     opacity: 0.8,
//   },

//   // Description
//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: fontSize(17),
//     opacity: 0.75,
//   },

//   // Arrow
//   arrowContainer: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginLeft: spacing(0.7),
//     flexShrink: 0,
//   },

// }));

// export default AnnouncementCard;














// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   CalendarDays,
//   ChevronRight,
// } from 'lucide-react-native';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const AnnouncementCard = ({
//   title,
//   date,
//   description,
//   icon: Icon,
//   important = false,
//   onPress,
// }) => {
//   return (
//     <Pressable
//       style={styles.announcementCard}
//       onPress={onPress}
//       android_ripple={{color: '#F4DEC0'}}>

//       {/* Announcement Icon */}
//       <View style={styles.iconContainer}>
//         {Icon && (
//           <Icon
//             size={moderateScale(21)}
//             color={styles.icon.color}
//             strokeWidth={1.8}
//           />
//         )}
//       </View>

//       {/* Announcement Information */}
//       <View style={styles.announcementContent}>

//         {/* Important Badge */}
//         {important && (
//           <View style={styles.importantBadge}>
//             <Text style={styles.importantText}>
//               Important
//             </Text>
//           </View>
//         )}

//         {/* Title */}
//         <Text style={styles.announcementTitle}>
//           {title}
//         </Text>

//         {/* Date */}
//         <View style={styles.dateContainer}>
//           <CalendarDays
//             size={moderateScale(13)}
//             color={styles.icon.color}
//             strokeWidth={1.8}
//           />

//           <Text style={styles.dateText}>
//             {date}
//           </Text>
//         </View>

//         {/* Description */}
//         <Text style={styles.description}>
//           {description}
//         </Text>

//       </View>

//       {/* Right Arrow */}
//       <View style={styles.arrowContainer}>
//         <ChevronRight
//           size={moderateScale(21)}
//           color={styles.arrow.color}
//           strokeWidth={1.8}
//         />
//       </View>

//     </Pressable>
//   );
// };

// // Styles
// const styles = StyleSheet.create(theme => ({

//   announcementCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.6),
//     marginBottom: spacing(1.7),
//     minWidth: 0,
//     borderRadius: moderateScale(3),
//     overflow: 'hidden',
//   },

//   icon: {
//     color: '#B87528',
//   },

//   arrow: {
//     color: theme.colors.text,
//   },

//   // Icon Container
//   iconContainer: {
//     width: moderateScale(45),
//     height: moderateScale(45),
//     borderRadius: moderateScale(11),
//     backgroundColor: theme.colors.secondary,
//     borderWidth: 1,
//     borderColor: theme.colors.isFocused,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: spacing(1.7),
//     flexShrink: 0,
//   },

//   // Content
//   announcementContent: {
//     flex: 1,
//     minWidth: 0,
//     justifyContent: 'center',
//   },

//   // Important Badge
//   importantBadge: {
//     alignSelf: 'flex-start',
//     backgroundColor: '#C83232',
//     paddingHorizontal: spacing(1),
//     paddingVertical: spacing(0.35),
//     borderRadius: moderateScale(5),
//     marginBottom: spacing(0.5),
//   },

//   importantText: {
//     color: '#FFFFFF',
//     fontSize: fontSize(10),
//     fontWeight: '600',
//   },

//   // Title
//   announcementTitle: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//     fontWeight: '700',
//     marginBottom: spacing(0.6),
//   },

//   // Date
//   dateContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(0.6),
//     marginBottom: spacing(0.6),
//   },

//   dateText: {
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     opacity: 0.8,
//   },

//   // Description
//   description: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: fontSize(17),
//     opacity: 0.75,
//   },

//   // Arrow
//   arrowContainer: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginLeft: spacing(0.7),
//     flexShrink: 0,
//   },

// }));

// export default AnnouncementCard;
