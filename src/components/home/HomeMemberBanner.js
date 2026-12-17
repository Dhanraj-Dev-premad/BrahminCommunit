
import React from 'react';

import {
  View,
  Text,
  Pressable,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const HomeMemberBanner = ({
  title,
  description,
  buttonTitle,
  onPress,
}) => {
  const fonts = useAppFonts();
  const {t} = useTranslation();

  const displayTitle = title ?? t('home.memberBanner.title');

  const displayDescription =
    description ?? t('home.memberBanner.description');

  const displayButtonTitle =
    buttonTitle ?? t('home.memberBanner.button');

  return (
    <View style={styles.wrapper}>

      <Pressable
        onPress={onPress}
        style={({pressed}) => [
          styles.container,
          pressed && styles.pressed,
        ]}
        android_ripple={{
          color: '#7A321C',
        }}
        accessibilityRole="button"
        accessibilityLabel={displayButtonTitle}>

        {/* LEFT CONTENT */}

        <View style={styles.content}>

          <Text
            style={[
              styles.title,
              {fontFamily: fonts.bold},
            ]}>
            {displayTitle}
          </Text>

          <Text
            style={[
              styles.description,
              {fontFamily: fonts.regular},
            ]}>
            {displayDescription}
          </Text>

        </View>

        {/* RIGHT BUTTON */}

        <View style={styles.button}>

          <Text
            style={[
              styles.buttonText,
              {fontFamily: fonts.bold},
            ]}>
            {displayButtonTitle}
          </Text>

        </View>

      </Pressable>

    </View>
  );
};

export default HomeMemberBanner;

const styles = StyleSheet.create(theme => ({

  wrapper: {
    marginHorizontal: moderateScale(5),
    marginVertical: moderateScale(10),
  },

  container: {
    backgroundColor: '#5C1F08',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(10),
    minHeight: moderateScale(110),
    borderRadius: 0,
    overflow: 'hidden',
  },

  pressed: {
    opacity: 0.9,
  },

  // LEFT CONTENT

  content: {
    flex: 1,
    justifyContent: 'center',
    paddingRight: moderateScale(10),
  },

  title: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(18),
    color: '#FFFFFF',
    marginBottom: moderateScale(5),
  },

  description: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(10),
    lineHeight: moderateScale(19),
    color: '#E8D5C8',
  },

  // RIGHT BUTTON

  button: {
    backgroundColor: '#FFFFFF',
    minHeight: moderateScale(40),
    minWidth: moderateScale(100),
    paddingHorizontal: moderateScale(5),
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(12),
    color: '#61230F',
    textAlign: 'center',
  },

}));
























// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// const HomeMemberBanner = ({
//   title = 'Become a Member',
//   description = 'Join our community and contribute to the growth, unity and welfare of the brahmin society.',
//   buttonTitle = 'Join Our Community',
//   onPress,
// }) => {
//   return (
//     <View style={styles.wrapper}>

//       <Pressable
//         onPress={onPress}
//         style={({pressed}) => [
//           styles.container,
//           pressed && styles.pressed,
//         ]}
//         android_ripple={{
//           color: '#7A321C',
//         }}
//         accessibilityRole="button"
//         accessibilityLabel={buttonTitle}>

//         {/* LEFT CONTENT */}

//         <View style={styles.content}>

//           <Text style={styles.title}>
//             {title}
//           </Text>

//           <Text style={styles.description}>
//             {description}
//           </Text>

//         </View>

//         {/* RIGHT BUTTON */}

//         <View style={styles.button}>

//           <Text style={styles.buttonText}>
//             {buttonTitle}
//           </Text>

//         </View>

//       </Pressable>

//     </View>
//   );
// };

// export default HomeMemberBanner;


// const styles = StyleSheet.create(theme => ({

//   wrapper: {
//     marginHorizontal: moderateScale(5),
//     marginVertical: moderateScale(10),
//   },

//   container: {
//     backgroundColor: '#5C1F08',

//     flexDirection: 'row',
//     alignItems: 'center',

//     paddingHorizontal: moderateScale(10),
//     paddingVertical: moderateScale(10),

//     minHeight: moderateScale(110),

//     borderRadius: 0,

//     overflow: 'hidden',
//   },

//   pressed: {
//     opacity: 0.9,
//   },

//   // LEFT CONTENT

//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     paddingRight: moderateScale(10),
//   },

//   title: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(18),
//     color: '#FFFFFF',
//     marginBottom: moderateScale(5),
//   },

//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(10),
//     lineHeight: moderateScale(19),
//     color: '#E8D5C8',
//   },

//   // RIGHT BUTTON

//   button: {
//     backgroundColor: '#FFFFFF',

//     minHeight: moderateScale(40),
//     minWidth: moderateScale(100),

//     paddingHorizontal: moderateScale(5),

//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   buttonText: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(12),
//     color: '#61230F',
//     textAlign: 'center',
//   },

// }));














// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {ArrowRight} from 'lucide-react-native';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const HomeMemberBanner = ({
//   title = 'Become a Member',
//   description = 'Join our community and stay connected with our traditions, culture and people.',
//   buttonTitle = 'Join Now',
//   onPress,
// }) => {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>{title}</Text>

//       <Text style={styles.description}>
//         {description}
//       </Text>

//       <Pressable
//         style={styles.button}
//         onPress={onPress}
//         android_ripple={{color: '#7A2632'}}>

//         <Text style={styles.buttonText}>
//           {buttonTitle}
//         </Text>

//         <ArrowRight
//           size={moderateScale(18)}
//           color="#600D19"
//         />
//       </Pressable>
//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     backgroundColor: theme.colors.primary,
//     borderRadius: moderateScale(16),
//     padding: spacing(5),
//     marginVertical: spacing(3),
//     alignItems: 'center',
//   },

//   title: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: '#FFFFFF',
//     fontSize: fontSize(21),
//     textAlign: 'center',
//     marginBottom: spacing(2),
//   },

//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: '#FFFFFF',
//     opacity: 0.9,
//     fontSize: fontSize(13),
//     lineHeight: moderateScale(21),
//     textAlign: 'center',
//     marginBottom: spacing(4),
//   },

//   button: {
//     backgroundColor: '#F4DEC0',
//     paddingVertical: spacing(3),
//     paddingHorizontal: spacing(5),
//     borderRadius: moderateScale(8),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: spacing(2),
//   },

//   buttonText: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: '#600D19',
//     fontSize: fontSize(14),
//   },
// }));

// export default HomeMemberBanner;









// // import React from 'react';
// // import {
// //   View,
// //   Text,
// //   Pressable,
// //   StyleSheet,
// // } from 'react-native';
// // import { ArrowRight } from 'lucide-react-native';
// // import { moderateScale, fontSize, spacing } from '../../hooks/responsive';

// // const HomeMemberBanner = ({
// //   title = 'Become a Member',
// //   description = 'Join our community and stay connected with our traditions, culture and people.',
// //   buttonTitle = 'Join Now',
// //   onPress,
// // }) => {
// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.title}>{title}</Text>

// //       <Text style={styles.description}>
// //         {description}
// //       </Text>

// //       <Pressable
// //         style={styles.button}
// //         onPress={onPress}
// //         android_ripple={{ color: '#7A2632' }}
// //       >
// //         <Text style={styles.buttonText}>{buttonTitle}</Text>

// //         <ArrowRight
// //           size={moderateScale(18)}
// //           color="#600D19"
// //         />
// //       </Pressable>
// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create(theme => ({
// //   container: {
// //     backgroundColor: theme.colors.primary,
// //     borderRadius: moderateScale(16),
// //     padding: spacing(5),
// //     marginVertical: spacing(3),
// //     alignItems: 'center',
// //   },

// //   title: {
// //     color: '#FFFFFF',
// //     fontSize: fontSize(21),
// //     fontWeight: '700',
// //     textAlign: 'center',
// //     marginBottom: spacing(2),
// //   },

// //   description: {
// //     color: '#FFFFFF',
// //     opacity: 0.9,
// //     fontSize: fontSize(13),
// //     lineHeight: moderateScale(21),
// //     textAlign: 'center',
// //     marginBottom: spacing(4),
// //   },

// //   button: {
// //     backgroundColor: '#F4DEC0',
// //     paddingVertical: spacing(3),
// //     paddingHorizontal: spacing(5),
// //     borderRadius: moderateScale(8),
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //     gap: spacing(2),
// //   },

// //   buttonText: {
// //     color: '#600D19',
// //     fontSize: fontSize(14),
// //     fontWeight: '700',
// //   },
// // }));

// // export default HomeMemberBanner;
