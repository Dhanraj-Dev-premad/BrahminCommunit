
import React from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {
  MapPin,
  UserRound,
  ArrowRight,
} from 'lucide-react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const AssociateCard = ({
  name,
  designation,
  location,
  imageSource,
  onPress,
}) => {
  const fonts = useAppFonts();
  const {t} = useTranslation();

  return (
    <View style={styles.container}>

      {/* Profile Image */}
      <View style={styles.imageContainer}>
        {imageSource ? (
          <Image
            source={imageSource}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <UserRound
            size={moderateScale(32)}
            color={styles.placeholderIcon.color}
          />
        )}
      </View>

      {/* Associate Details */}
      <View style={styles.detailsContainer}>

        <Text
          numberOfLines={1}
          style={[
            styles.name,
            {fontFamily: fonts.bold},
          ]}>
          {name}
        </Text>

        <Text
          numberOfLines={1}
          style={[
            styles.designation,
            {fontFamily: fonts.semiBold},
          ]}>
          {designation}
        </Text>

        <View style={styles.locationContainer}>
          <MapPin
            size={moderateScale(13)}
            color={styles.locationIcon.color}
          />

          <Text
            numberOfLines={1}
            style={[
              styles.location,
              {fontFamily: fonts.regular},
            ]}>
            {location}
          </Text>
        </View>

      </View>

      {/* View Profile Button */}
      <Pressable
        onPress={onPress}
        style={styles.button}>

        <Text
          style={[
            styles.buttonText,
            {fontFamily: fonts.medium},
          ]}>
          {t('associates.viewProfile')}
        </Text>

        <ArrowRight
          size={moderateScale(13)}
          color={styles.buttonText.color}
        />

      </Pressable>

    </View>
  );
};

const styles = StyleSheet.create(theme => ({

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: moderateScale(5),
    padding: spacing(1.5),
    marginBottom: spacing(1.5),
    minHeight: moderateScale(91),
    gap: spacing(1.5),
  },

  imageContainer: {
    width: moderateScale(66),
    height: moderateScale(66),
    borderRadius: moderateScale(10),
    overflow: 'hidden',
    backgroundColor: theme.colors.isFocused,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  image: {
    width: '100%',
    height: '100%',
  },

  placeholderIcon: {
    color: theme.colors.primary,
  },

  detailsContainer: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
    gap: spacing(0.5),
  },

  name: {
    fontSize: fontSize(14),
    color: theme.colors.text,
  },

  designation: {
    fontSize: fontSize(11),
    color: theme.colors.primary,
  },

  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(0.5),
    marginTop: spacing(0.7),
  },

  locationIcon: {
    color: theme.colors.primary,
  },

  location: {
    fontSize: fontSize(10),
    color: theme.colors.text,
    flexShrink: 1,
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: spacing(1),
    paddingVertical: spacing(1),
    gap: spacing(0.5),
    flexShrink: 0,
  },

  buttonText: {
    color: theme.colors.text,
    fontSize: fontSize(10),
  },

}));

export default AssociateCard;












// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   Pressable,
// } from 'react-native';

// import {
//   MapPin,
//   UserRound,
//   ArrowRight,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const AssociateCard = ({
//   name,
//   designation,
//   location,
//   imageSource,
//   onPress,
// }) => {
//   return (
//     <View style={styles.container}>

//       {/* Profile Image */}
//       <View style={styles.imageContainer}>
//         {imageSource ? (
//           <Image
//             source={imageSource}
//             style={styles.image}
//             resizeMode="cover"
//           />
//         ) : (
//           <UserRound
//             size={moderateScale(32)}
//             color={styles.placeholderIcon.color}
//           />
//         )}
//       </View>

//       {/* Associate Details */}
//       <View style={styles.detailsContainer}>

//         <Text
//           numberOfLines={1}
//           style={styles.name}>
//           {name}
//         </Text>

//         <Text
//           numberOfLines={1}
//           style={styles.designation}>
//           {designation}
//         </Text>

//         <View style={styles.locationContainer}>
//           <MapPin
//             size={moderateScale(13)}
//             color={styles.locationIcon.color}
//           />

//           <Text
//             numberOfLines={1}
//             style={styles.location}>
//             {location}
//           </Text>
//         </View>

//       </View>

//       {/* View Profile Button */}
//       <Pressable
//         onPress={onPress}
//         style={styles.button}>

//         <Text style={styles.buttonText}>
//           View Profile
//         </Text>

//         <ArrowRight
//           size={moderateScale(13)}
//           color={styles.buttonText.color}
//         />

//       </Pressable>

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({

//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     borderRadius: moderateScale(5),
//     padding: spacing(1.5),
//     marginBottom: spacing(1.5),
//     minHeight: moderateScale(91),
//     gap: spacing(1.5),
//   },

//   imageContainer: {
//     width: moderateScale(66),
//     height: moderateScale(66),
//     borderRadius: moderateScale(10),
//     overflow: 'hidden',
//     backgroundColor: theme.colors.isFocused,
//     alignItems: 'center',
//     justifyContent: 'center',
//     flexShrink: 0,
//   },

//   image: {
//     width: '100%',
//     height: '100%',
//   },

//   placeholderIcon: {
//     color: theme.colors.primary,
//   },

//   detailsContainer: {
//     flex: 1,
//     minWidth: 0,
//     justifyContent: 'center',
//     gap: spacing(0.5),
//   },

//   name: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },

//   designation: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     fontSize: fontSize(11),
//     color: theme.colors.primary,
//   },

//   locationContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(0.5),
//     marginTop: spacing(0.7),
//   },

//   locationIcon: {
//     color: theme.colors.primary,
//   },

//   location: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(10),
//     color: theme.colors.text,
//     flexShrink: 1,
//   },

//   button: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1),
//     paddingVertical: spacing(1),
//     gap: spacing(0.5),
//     flexShrink: 0,
//   },

//   buttonText: {
//     fontFamily: theme.typography.fontFamily.medium,
//     color: theme.colors.text,
//     fontSize: fontSize(10),
//   },

// }));

// export default AssociateCard;



















// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   Pressable,
// } from 'react-native';

// import {
//   MapPin,
//   UserRound,
//   ArrowRight,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   scale,
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const AssociateCard = ({
//   name,
//   designation,
//   location,
//   imageSource,
//   onPress,
// }) => {
//   return (
//     <View style={styles.container}>

//       {/* Profile Image */}
//       <View style={styles.imageContainer}>
//         {imageSource ? (
//           <Image
//             source={imageSource}
//             style={styles.image}
//             resizeMode="cover"
//           />
//         ) : (
//           <UserRound
//             size={moderateScale(32)}
//             color={styles.placeholderIcon.color}
//           />
//         )}
//       </View>

//       {/* Associate Details */}
//       <View style={styles.detailsContainer}>

//         <Text
//           numberOfLines={1}
//           style={styles.name}>
//           {name}
//         </Text>

//         <Text
//           numberOfLines={1}
//           style={styles.designation}>
//           {designation}
//         </Text>

//         <View style={styles.locationContainer}>
//           <MapPin
//             size={moderateScale(13)}
//             color={styles.locationIcon.color}
//           />

//           <Text
//             numberOfLines={1}
//             style={styles.location}>
//             {location}
//           </Text>
//         </View>

//       </View>

//       {/* View Profile Button */}
//       <Pressable
//         onPress={onPress}
//         style={styles.button}>

//         <Text style={styles.buttonText}>
//           View Profile
//         </Text>

//         <ArrowRight
//           size={moderateScale(13)}
//           color={styles.buttonText.color}
//         />

//       </Pressable>

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     borderRadius: moderateScale(5),
//     padding: spacing(1.5),
//     marginBottom: spacing(1.5),
//     minHeight: moderateScale(91),
//     gap: spacing(1.5),
//   },

//   imageContainer: {
//     width: moderateScale(66),
//     height: moderateScale(66),
//     borderRadius: moderateScale(10),
//     overflow: 'hidden',
//     backgroundColor: theme.colors.isFocused,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   image: {
//     width: '100%',
//     height: '100%',
//   },

//   placeholderIcon: {
//     color: theme.colors.primary,
//   },

//   detailsContainer: {
//     flex: 1,
//     minWidth: 0,
//     justifyContent: 'center',
//     gap: spacing(0.5),
//   },

//   name: {
//     fontSize: fontSize(14),
//     fontWeight: '800',
//     color: theme.colors.text,
//   },

//   designation: {
//     fontSize: fontSize(11),
//     fontWeight: '600',
//     color: theme.colors.primary,
//   },

//   locationContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(0.5),
//     marginTop: spacing(0.7),
//   },

//   locationIcon: {
//     color: theme.colors.primary,
//   },

//   location: {
//     fontSize: fontSize(10),
//     color: theme.colors.text,
//     flexShrink: 1,
//   },

//   button: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1),
//     paddingVertical: spacing(1),
//     gap: spacing(0.5),
//   },

//   buttonText: {
//     color: theme.colors.text,
//     fontSize: fontSize(10),
//     fontWeight: '500',
//   },
// }));

// export default AssociateCard;