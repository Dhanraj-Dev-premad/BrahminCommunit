
import React from 'react';

import {
  View,
  Text,
  Pressable,
} from 'react-native';

import {
  ChevronRight,
} from 'lucide-react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const VisionInfoCard = ({
  title,
  description,
  Icon,
  onPress,
}) => {
  const fonts = useAppFonts();

  return (
    <Pressable
      onPress={onPress}
      style={styles.card}>

      <View style={styles.iconBox}>
        {Icon && (
          <Icon
            size={moderateScale(21)}
            color="#B77B35"
            strokeWidth={2}
          />
        )}
      </View>

      <View style={styles.textContainer}>
        <Text
          style={[
            styles.title,
            {fontFamily: fonts.bold},
          ]}>
          {title}
        </Text>

        <Text
          style={[
            styles.description,
            {fontFamily: fonts.regular},
          ]}>
          {description}
        </Text>
      </View>

      <ChevronRight
        size={moderateScale(20)}
        color="#777777"
        strokeWidth={1.6}
      />
    </Pressable>
  );
};

export default VisionInfoCard;

const styles = StyleSheet.create(theme => ({

  card: {
    minHeight: moderateScale(81),
    backgroundColor: theme.colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing(1.5),
    paddingVertical: spacing(1.5),
    marginBottom: spacing(1.5),
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: spacing(1.5),
  },

  iconBox: {
    width: moderateScale(42),
    height: moderateScale(42),
    backgroundColor: theme.colors.background,
    borderRadius: moderateScale(9),
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  textContainer: {
    flex: 1,
    minWidth: 0,
  },

  title: {
    color: theme.colors.text,
    fontSize: fontSize(13),
    marginBottom: spacing(0.5),
  },

  description: {
    color: theme.colors.text,
    fontSize: fontSize(11),
    lineHeight: moderateScale(16),
    opacity: 0.8,
  },

}));












// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {
//   ChevronRight,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const VisionInfoCard = ({
//   title,
//   description,
//   Icon,
//   onPress,
// }) => {
//   return (
//     <Pressable
//       onPress={onPress}
//       style={styles.card}
//     >
//       <View style={styles.iconBox}>
//         {Icon && (
//           <Icon
//             size={moderateScale(21)}
//             color="#B77B35"
//             strokeWidth={2}
//           />
//         )}
//       </View>

//       <View style={styles.textContainer}>
//         <Text style={styles.title}>
//           {title}
//         </Text>

//         <Text style={styles.description}>
//           {description}
//         </Text>
//       </View>

//       <ChevronRight
//         size={moderateScale(20)}
//         color="#777777"
//         strokeWidth={1.6}
//       />
//     </Pressable>
//   );
// };

// export default VisionInfoCard;

// const styles = StyleSheet.create(theme => ({

//   card: {
//     minHeight: moderateScale(81),
//     backgroundColor: theme.colors.card,
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: spacing(1.5),
//     paddingVertical: spacing(1.5),
//     marginBottom: spacing(1.5),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     gap: spacing(1.5),
//   },

//   iconBox: {
//     width: moderateScale(42),
//     height: moderateScale(42),
//     backgroundColor: theme.colors.background,
//     borderRadius: moderateScale(9),
//     alignItems: 'center',
//     justifyContent: 'center',
//     flexShrink: 0,
//   },

//   textContainer: {
//     flex: 1,
//     minWidth: 0,
//   },

//   title: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.text,
//     fontSize: fontSize(13),
//     marginBottom: spacing(0.5),
//   },

//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     lineHeight: moderateScale(16),
//     opacity: 0.8,
//   },

// }));












// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {
//   ChevronRight,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const VisionInfoCard = ({
//   title,
//   description,
//   Icon,
//   onPress,
// }) => {
//   return (
//     <Pressable
//       onPress={onPress}
//       style={styles.card}
//     >
//       <View style={styles.iconBox}>
//         {Icon && (
//           <Icon
//             size={moderateScale(21)}
//             color="#B77B35"
//             strokeWidth={2}
//           />
//         )}
//       </View>

//       <View style={styles.textContainer}>
//         <Text style={styles.title}>
//           {title}
//         </Text>

//         <Text style={styles.description}>
//           {description}
//         </Text>
//       </View>

//       <ChevronRight
//         size={moderateScale(20)}
//         color="#777777"
//         strokeWidth={1.6}
//       />
//     </Pressable>
//   );
// };

// export default VisionInfoCard;

// const styles = StyleSheet.create(theme => ({
//   card: {
//     minHeight: moderateScale(81),
//     backgroundColor: theme.colors.card,
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: spacing(1.5),
//     paddingVertical: spacing(1.5),
//     marginBottom: spacing(1.5),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     gap: spacing(1.5),
//   },

//   iconBox: {
//     width: moderateScale(42),
//     height: moderateScale(42),
//     backgroundColor: theme.colors.background,
//     borderRadius: moderateScale(9),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   textContainer: {
//     flex: 1,
//   },

//   title: {
//     color: theme.colors.text,
//     fontSize: fontSize(13),
//     fontWeight: '700',
//     marginBottom: spacing(0.5),
//   },

//   description: {
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     lineHeight: moderateScale(16),
//     opacity: 0.8,
//   },
// }));
