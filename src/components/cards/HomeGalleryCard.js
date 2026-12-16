
import React from 'react';

import {
  Image,
  Pressable,
  View,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {ImageIcon} from 'lucide-react-native';

import {
  moderateScale,
} from '../../hooks/responsive';

const HomeGalleryCard = ({
  imageSource,
  onPress,
}) => {
  return (
    <Pressable
      style={({pressed}) => [
        styles.container,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
      disabled={!onPress}>

      {imageSource ? (
        <Image
          source={imageSource}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.placeholder}>
          <ImageIcon
            size={moderateScale(32)}
            color={styles.placeholderIcon.color}
            strokeWidth={1.5}
          />
        </View>
      )}

    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    minWidth: 0,
    aspectRatio: 1.20,
    overflow: 'hidden',
  },

  pressed: {
    opacity: 0.8,
  },

  image: {
    width: '100%',
    height: '100%',
  },

  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.secondary,
  },

  placeholderIcon: {
    color: theme.colors.primary,
  },
}));

export default HomeGalleryCard;
















// import React from 'react';

// import {
//   View,
//   Image,
//   Pressable,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {ImageIcon} from 'lucide-react-native';

// import {
//   moderateScale,
//   spacing,
// } from '../../hooks/responsive';

// const HomeGalleryCard = ({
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

//       <View style={styles.imageContainer}>

//         {imageSource ? (
//           <Image
//             source={imageSource}
//             style={styles.image}
//             resizeMode="cover"
//           />
//         ) : (
//           <View style={styles.placeholder}>
//             <ImageIcon
//               size={moderateScale(32)}
//               color={styles.placeholderIcon.color}
//               strokeWidth={1.5}
//             />
//           </View>
//         )}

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
//    // borderWidth: 1,
//     borderColor: theme.colors.border,
//     borderRadius: moderateScale(5),
//     padding: spacing(0.5),
//     overflow: 'hidden',
//   },

//   pressed: {
//     opacity: 0.8,
//   },

//   imageContainer: {
//     width: '100%',
//     aspectRatio: 1.35,
//     //borderRadius: moderateScale(4),
//     overflow: 'hidden',
//     backgroundColor: theme.colors.secondary,
//   },

//   image: {
//     width: '100%',
//     height: '100%',
//   },

//   placeholder: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: theme.colors.secondary,
//   },

//   placeholderIcon: {
//     color: theme.colors.primary,
//   },

// }));

// export default HomeGalleryCard;












// import React from 'react';

// import {
//   View,
//   Image,
//   Pressable,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {ImageIcon} from 'lucide-react-native';

// import {
//   moderateScale,
//   spacing,
// } from '../../hooks/responsive';

// const HomeGalleryCard = ({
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

//       <View style={styles.imageContainer}>

//         {imageSource ? (
//           <Image
//             source={imageSource}
//             style={styles.image}
//             resizeMode="cover"
//           />
//         ) : (
//           <View style={styles.placeholder}>
//             <ImageIcon
//               size={moderateScale(32)}
//               color={styles.placeholderIcon.color}
//               strokeWidth={1.5}
//             />
//           </View>
//         )}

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
//     borderRadius: moderateScale(5),
//     padding: spacing(0.5),
//     overflow: 'hidden',
//   },

//   pressed: {
//     opacity: 0.8,
//   },

//   imageContainer: {
//     width: '100%',
//     aspectRatio: 1.35,
//     borderRadius: moderateScale(4),
//     overflow: 'hidden',
//     backgroundColor: theme.colors.secondary,
//   },

//   image: {
//     width: '100%',
//     height: '100%',
//   },

//   placeholder: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: theme.colors.secondary,
//   },

//   placeholderIcon: {
//     color: theme.colors.primary,
//   },

// }));

// export default HomeGalleryCard;
