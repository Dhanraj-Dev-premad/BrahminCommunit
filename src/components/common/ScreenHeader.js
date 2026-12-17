
import React from 'react';

import {
  View,
  Text,
  Pressable,
  StatusBar,
  Image,
} from 'react-native';

import {ArrowLeft} from 'lucide-react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const ScreenHeader = ({
  title,
  navigation,
  onBackPress,
  showBackButton = true,
  fallbackRoute = 'HomeScreen',
}) => {
  const fonts = useAppFonts();

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
      return;
    }

    if (!navigation) {
      console.log('Navigation prop is missing');
      return;
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    // Fallback when no previous screen exists
    if (fallbackRoute) {
      navigation.navigate(fallbackRoute);
    }
  };

  return (
    <>
      <StatusBar
        backgroundColor="#61230F"
        barStyle="light-content"
      />

      <View style={styles.header}>

        {/* Left side */}
        <View style={styles.leftSection}>
          {showBackButton && (
            <Pressable
              onPress={handleBack}
              style={styles.backButton}
              hitSlop={12}
              android_ripple={{
                color: 'rgba(255,255,255,0.15)',
                borderless: true,
              }}>
              <ArrowLeft
                size={moderateScale(25)}
                color="#FFFFFF"
                strokeWidth={2}
              />
            </Pressable>
          )}
        </View>

        {/* Center title */}
        <View
          style={styles.titleContainer}
          pointerEvents="none">

          <Text
            style={[
              styles.title,
              {fontFamily: fonts.bold},
            ]}
            numberOfLines={1}>
            {title}
          </Text>

        </View>

        {/* Right decorative image */}
        <Image
          source={require('../../assets/images/headerImage.png')}
          style={styles.headerCircleImage}
          resizeMode="cover"
          pointerEvents="none"
        />

      </View>
    </>
  );
};

export default ScreenHeader;

const styles = StyleSheet.create(theme => ({
  header: {
    height: moderateScale(90),
    width: '100%',
    backgroundColor: '#61230F',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(16),
    overflow: 'hidden',
  },

  leftSection: {
    flex: 1,
    justifyContent: 'center',
    zIndex: 10,
    elevation: 10,
  },

  backButton: {
    width: moderateScale(36),
    height: moderateScale(40),
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{translateY: moderateScale(12)}],
    zIndex: 10,
    elevation: 10,
  },

  titleContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: moderateScale(55),
    zIndex: 1,
    transform: [{translateY: moderateScale(12)}],
  },

  title: {
    fontSize: fontSize(20),
    color: '#FFFFFF',
    textAlign: 'center',
  },

  headerCircleImage: {
    position: 'absolute',
    right: moderateScale(-10),
    bottom: moderateScale(-10),
    width: moderateScale(90),
    height: moderateScale(90),
    transform: [{rotate: '10deg'}],
  },
}));










// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
//   StatusBar,
//   Image,
// } from 'react-native';

// import {ArrowLeft} from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// const ScreenHeader = ({
//   title,
//   navigation,
//   onBackPress,
//   showBackButton = true,
// }) => {
//   const fonts = useAppFonts();

//   const handleBack = () => {
//     if (onBackPress) {
//       onBackPress();
//     } else if (navigation?.canGoBack()) {
//       navigation.goBack();
//     }
//   };

//   return (
//     <>
//       <StatusBar
//         backgroundColor="#61230F"
//         barStyle="light-content"
//       />

//       <View style={styles.header}>

//         {/* Left side */}
//         <View style={styles.leftSection}>
//           {showBackButton && (
//             <Pressable
//               onPress={handleBack}
//               style={styles.backButton}
//               hitSlop={10}>
//               <ArrowLeft
//                 size={moderateScale(25)}
//                 color="#FFFFFF"
//                 strokeWidth={2}
//               />
//             </Pressable>
//           )}
//         </View>

//         {/* Center title */}
//         <View style={styles.titleContainer}>
//           <Text
//             style={[
//               styles.title,
//               {fontFamily: fonts.bold},
//             ]}
//             numberOfLines={1}>
//             {title}
//           </Text>
//         </View>

//         {/* Right decorative image */}
//         <Image
//           source={require('../../assets/images/headerImage.png')}
//           style={styles.headerCircleImage}
//           resizeMode="cover"
//         />

//       </View>
//     </>
//   );
// };

// export default ScreenHeader;
// const styles = StyleSheet.create(theme => ({

//   header: {
//     height: moderateScale(90),
//     width: '100%',
//     backgroundColor: '#61230F',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: moderateScale(16),
//     overflow: 'hidden',
//   },

//   leftSection: {
//     flex: 1,
//     justifyContent: 'center',
//   },

//  backButton: {
//   width: moderateScale(36),
//   height: moderateScale(40),
//   justifyContent: 'center',
//   alignItems: 'center',
//   transform: [{translateY: moderateScale(12)}],
// },

// titleContainer: {
//   position: 'absolute',
//   left: 0,
//   right: 0,
//   alignItems: 'center',
//   justifyContent: 'center',
//   paddingHorizontal: moderateScale(55),
//   zIndex: 1,
//   transform: [{translateY: moderateScale(12)}],
// },

//   title: {
//     fontSize: fontSize(20),
//     color: '#FFFFFF',
//     textAlign: 'center',
//   },

//   headerCircleImage: {
//     position: 'absolute',
//     right: moderateScale(-10),
//     bottom: moderateScale(-10),
//     width: moderateScale(90),
//     height: moderateScale(90),
//     transform: [{rotate: '10deg'}],
//   },

// }));










// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
//   StatusBar,
//   Image,
// } from 'react-native';

// import {SafeAreaView} from 'react-native-safe-area-context';

// import {ArrowLeft} from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// const ScreenHeader = ({
//   title,
//   navigation,
//   onBackPress,
//   showBackButton = true,
// }) => {
//   const handleBack = () => {
//     if (onBackPress) {
//       onBackPress();
//     } else if (navigation?.canGoBack()) {
//       navigation.goBack();
//     }
//   };

//   return (

//   <>
//     <StatusBar
//       backgroundColor="#61230F"
//       barStyle="light-content"
//     />

//     <View style={styles.header}>
//       {/* Left side */}
//       <View style={styles.leftSection}>
//         {showBackButton && (
//           <Pressable
//             onPress={handleBack}
//             style={styles.backButton}
//             hitSlop={10}>
//             <ArrowLeft
//               size={moderateScale(25)}
//               color="#FFFFFF"
//               strokeWidth={2}
//             />
//           </Pressable>
//         )}
//       </View>

//       {/* Center title */}
//       <View style={styles.titleContainer}>
//         <Text style={styles.title} numberOfLines={1}>
//           {title}
//         </Text>
//       </View>

//       {/* Right decorative image */}
//       <Image
//         source={require('../../assets/images/headerImage.png')}
//         style={styles.headerCircleImage}
//         resizeMode="cover"
//       />
//     </View>
//   </>
// );
//   //   <SafeAreaView style={styles.safeArea} edges={['top']}>
//   //     <StatusBar
//   //       backgroundColor="#61230F"
//   //       barStyle="light-content"
//   //     />

//   //     <View style={styles.header}>
//   //       {/* Left side */}
//   //       <View style={styles.leftSection}>
//   //         {showBackButton && (
//   //           <Pressable
//   //             onPress={handleBack}
//   //             style={styles.backButton}
//   //             hitSlop={10}>
//   //             <ArrowLeft
//   //               size={moderateScale(25)}
//   //               color="#FFFFFF"
//   //               strokeWidth={2}
//   //             />
//   //           </Pressable>
//   //         )}
//   //       </View>

//   //       {/* Center title */}
//   //       <View style={styles.titleContainer}>
//   //         <Text style={styles.title} numberOfLines={1}>
//   //           {title}
//   //         </Text>
//   //       </View>

//   //       {/* Right decorative image */}
//   //       <Image
//   //         source={require('../../assets/images/headerImage.png')}
//   //         style={styles.headerCircleImage}
//   //         resizeMode="cover"
//   //       />
//   //     </View>
//   //   </SafeAreaView>
//   // );
// };

// export default ScreenHeader;

// const styles = StyleSheet.create(theme => ({
//   safeArea: {
//     backgroundColor: '#61230F',
//   },

//   header: {
//     height: moderateScale(90),
//     width: '100%',
//     backgroundColor: '#61230F',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: moderateScale(16),
//     overflow: 'hidden',
//   },

//   leftSection: {
//     width: moderateScale(42),
//     zIndex: 2,
//     justifyContent: 'center',
//     alignItems: 'flex-start',
//   },

//   backButton: {
//     width: moderateScale(36),
//     height: moderateScale(40),
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   titleContainer: {
//   position: 'absolute',
//   left: 0,
//   right: 0,
//   alignItems: 'center',
//   justifyContent: 'center',
//   paddingHorizontal: moderateScale(55),
//   zIndex: 1,
// },

//   title: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(20),
//     color: '#FFFFFF',
//     textAlign: 'center',
//   },

//   headerCircleImage: {
   
//     position: 'absolute',
//     right: moderateScale(-10),
//     bottom:moderateScale(-10),
//     width: moderateScale(90),
//     height: moderateScale(90),
//     transform: [{rotate: '10deg'}],
//   },
// }));




// import React from 'react';
// import {
//   View,
//   Text,
//   Pressable,
//   StatusBar,
// } from 'react-native';
// import { ArrowLeft } from 'lucide-react-native';
// import { StyleSheet } from 'react-native-unistyles';
// import { moderateScale, fontSize } from '../../hooks/responsive';

// const ScreenHeader = ({
//   title,
//   navigation,
//   onBackPress,
//   showBackButton = true,
// }) => {
//   const handleBack = () => {
//     if (onBackPress) {
//       onBackPress();
//     } else if (navigation?.canGoBack()) {
//       navigation.goBack();
//     }
//   };

//   return (
//     <>
//       <StatusBar
//         backgroundColor="#61230F"
//         barStyle="light-content"
//       />

//       <View style={styles.header}>
//         {/* Left side */}
//         <View style={styles.leftSection}>
//           {showBackButton && (
//             <Pressable
//               onPress={handleBack}
//               style={styles.backButton}
//               hitSlop={10}
//             >
//               <ArrowLeft
//                 size={moderateScale(25)}
//                 color="#FFFFFF"
//                 strokeWidth={2}
//               />
//             </Pressable>
//           )}
//         </View>

//         {/* Center title */}
//         <View style={styles.titleContainer}>
//           <Text style={styles.title} numberOfLines={1}>
//             {title}
//           </Text>
//         </View>

//         {/* Right decorative pattern */}
//         <View style={styles.rightSection}>
//           <View style={styles.mandalaOuter}>
//             <View style={styles.mandalaMiddle}>
//               <View style={styles.mandalaInner} />
//             </View>
//           </View>

//           <View style={styles.mandalaLineOne} />
//           <View style={styles.mandalaLineTwo} />
//         </View>
//       </View>
//     </>
//   );
// };

// export default ScreenHeader;

// const styles = StyleSheet.create(theme => ({
//   header: {
//     height: moderateScale(64),
//     width: '100%',
//     backgroundColor: '#61230F',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: moderateScale(16),
//     overflow: 'hidden',
//   },

//   leftSection: {
//     width: moderateScale(42),
//     zIndex: 2,
//     justifyContent: 'center',
//     alignItems: 'flex-start',
//   },

//   backButton: {
//     width: moderateScale(36),
//     height: moderateScale(40),
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   titleContainer: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     zIndex: 2,
//     paddingHorizontal: moderateScale(4),
//   },

//   title: {
//     fontSize: fontSize(20),
//     fontWeight: '700',
//     color: '#FFFFFF',
//     textAlign: 'center',
//   },

//   rightSection: {
//     width: moderateScale(42),
//     height: '100%',
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//   },

//   mandalaOuter: {
//     width: moderateScale(100),
//     height: moderateScale(100),
//     borderRadius: moderateScale(50),
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.15)',
//     position: 'absolute',
//     right: moderateScale(-48),
//     top: moderateScale(-17),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   mandalaMiddle: {
//     width: '72%',
//     height: '72%',
//     borderRadius: moderateScale(50),
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.17)',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   mandalaInner: {
//     width: '55%',
//     height: '55%',
//     borderRadius: moderateScale(50),
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.18)',
//   },

//   mandalaLineOne: {
//     position: 'absolute',
//     width: moderateScale(90),
//     height: 1,
//     backgroundColor: 'rgba(255,255,255,0.12)',
//     right: moderateScale(-40),
//     transform: [{ rotate: '45deg' }],
//   },

//   mandalaLineTwo: {
//     position: 'absolute',
//     width: moderateScale(90),
//     height: 1,
//     backgroundColor: 'rgba(255,255,255,0.12)',
//     right: moderateScale(-40),
//     transform: [{ rotate: '-45deg' }],
//   },
// }));
