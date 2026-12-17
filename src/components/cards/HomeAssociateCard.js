
import React from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {UserRound} from 'lucide-react-native';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const HomeAssociateCard = ({
  name,
  designation,
  imageSource,
  onPress,
}) => {
  const fonts = useAppFonts();

  return (
    <Pressable
      style={({pressed}) => [
        styles.card,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      disabled={!onPress}
      android_ripple={{color: '#F4DEC0'}}>

      {/* Profile Image */}
      <View style={styles.imageContainer}>

        {imageSource ? (
          <Image
            source={imageSource}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.placeholder}>
            <UserRound
              size={moderateScale(38)}
              color={styles.placeholderIcon.color}
              strokeWidth={1.5}
            />
          </View>
        )}

      </View>

      {/* Associate Information */}
      <View style={styles.content}>

        <Text
          style={[
            styles.name,
            {fontFamily: fonts.bold},
          ]}
          numberOfLines={1}>
          {name}
        </Text>

        <Text
          style={[
            styles.designation,
            {fontFamily: fonts.regular},
          ]}
          numberOfLines={1}>
          {designation}
        </Text>

      </View>

    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({

  card: {
    flex: 1,
    minWidth: 0,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: moderateScale(3),
    overflow: 'hidden',
  },

  pressed: {
    opacity: 0.8,
  },

  // Image
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: theme.colors.secondary,
    overflow: 'hidden',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.secondary,
  },

  placeholderIcon: {
    color: theme.colors.primary,
  },

  // Information
  content: {
    paddingHorizontal: spacing(1),
    paddingVertical: spacing(1),
    minWidth: 0,
  },

  name: {
    color: theme.colors.text,
    fontSize: fontSize(16),
    marginBottom: spacing(0.4),
  },

  designation: {
    color: theme.colors.text,
    fontSize: fontSize(14),
    opacity: 0.7,
  },

}));

export default HomeAssociateCard;













// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   Pressable,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {UserRound} from 'lucide-react-native';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// const HomeAssociateCard = ({
//   name,
//   designation,
//   imageSource,
//   onPress,
// }) => {
//   const fonts = useAppFonts();

//   return (
//     <Pressable
//       style={({pressed}) => [
//         styles.card,
//         pressed && styles.pressed,
//       ]}
//       onPress={onPress}
//       disabled={!onPress}
//       android_ripple={{color: '#F4DEC0'}}>

//       {/* Profile Image */}
//       <View style={styles.imageContainer}>

//         {imageSource ? (
//           <Image
//             source={imageSource}
//             style={styles.image}
//             resizeMode="cover"
//           />
//         ) : (
//           <View style={styles.placeholder}>
//             <UserRound
//               size={moderateScale(38)}
//               color={styles.placeholderIcon.color}
//               strokeWidth={1.5}
//             />
//           </View>
//         )}

//       </View>

//       {/* Associate Information */}
//       <View style={styles.content}>

//         <Text
//           style={[
//             styles.name,
//             {fontFamily: fonts.bold},
//           ]}
//           numberOfLines={1}>
//           {name}
//         </Text>

//         <Text
//           style={[
//             styles.designation,
//             {fontFamily: fonts.regular},
//           ]}
//           numberOfLines={1}>
//           {designation}
//         </Text>

//       </View>

//     </Pressable>
//   );
// };

// // Styles
// const styles = StyleSheet.create(theme => ({

//   card: {
//     flex: 1,
//     minWidth: 0,
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     borderRadius: moderateScale(3),
//     overflow: 'hidden',
//   },

//   pressed: {
//     opacity: 0.8,
//   },

//   // Image
//   imageContainer: {
//     width: '100%',
//     aspectRatio: 1,
//     backgroundColor: theme.colors.secondary,
//     overflow: 'hidden',
//   },

//   image: {
//     width: '100%',
//     height: '100%',
//   },

//   placeholder: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: theme.colors.secondary,
//   },

//   placeholderIcon: {
//     color: theme.colors.primary,
//   },

//   // Information
//   content: {
//     paddingHorizontal: spacing(1),
//     paddingVertical: spacing(1),
//     minWidth: 0,
//   },

//   name: {
//     color: theme.colors.text,
//     fontSize: fontSize(16),
//     fontWeight: '700',
//     marginBottom: spacing(0.4),
//   },

//   designation: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//     opacity: 0.7,
//   },

// }));

// export default HomeAssociateCard;






















// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   Pressable,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {UserRound} from 'lucide-react-native';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const HomeAssociateCard = ({
//   name,
//   designation,
//   imageSource,
//   onPress,
// }) => {
//   return (
//     <Pressable
//       style={({pressed}) => [
//         styles.card,
//         pressed && styles.pressed,
//       ]}
//       onPress={onPress}
//       disabled={!onPress}
//       android_ripple={{color: '#F4DEC0'}}>

//       {/* Profile Image */}
//       <View style={styles.imageContainer}>

//         {imageSource ? (
//           <Image
//             source={imageSource}
//             style={styles.image}
//             resizeMode="cover"
//           />
//         ) : (
//           <View style={styles.placeholder}>
//             <UserRound
//               size={moderateScale(38)}
//               color={styles.placeholderIcon.color}
//               strokeWidth={1.5}
//             />
//           </View>
//         )}

//       </View>

//       {/* Associate Information */}
//       <View style={styles.content}>

//         <Text
//           style={styles.name}
//           numberOfLines={1}>
//           {name}
//         </Text>

//         <Text
//           style={styles.designation}
//           numberOfLines={1}>
//           {designation}
//         </Text>

//       </View>

//     </Pressable>
//   );
// };

// // Styles
// const styles = StyleSheet.create(theme => ({

//   card: {
//     flex: 1,
//     minWidth: 0,
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     borderRadius: moderateScale(3),
//     overflow: 'hidden',
//   },

//   pressed: {
//     opacity: 0.8,
//   },

//   // Image
//   imageContainer: {
//     width: '100%',
//     aspectRatio: 1,
//     backgroundColor: theme.colors.secondary,
//     overflow: 'hidden',
//   },

//   image: {
//     width: '100%',
//     height: '100%',
//   },

//   placeholder: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: theme.colors.secondary,
//   },

//   placeholderIcon: {
//     color: theme.colors.primary,
//   },

//   // Information
//   content: {
//     paddingHorizontal: spacing(1),
//     paddingVertical: spacing(1),
//     minWidth: 0,
//   },

//   name: {
//     color: theme.colors.text,
//     fontSize: fontSize(16),
//     fontWeight: '700',
//     marginBottom: spacing(0.4),
//   },

//   designation: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//     opacity: 0.7,
//   },

// }));

// export default HomeAssociateCard;
