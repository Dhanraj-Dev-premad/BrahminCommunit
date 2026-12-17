
import React, {useState} from 'react';

import {
  View,
  Text,
  ImageBackground,
  Pressable,
  useWindowDimensions,
} from 'react-native';

import {Carousel} from 'react-native-reanimated-carousel';
import LinearGradient from 'react-native-linear-gradient';

import {useTranslation} from 'react-i18next';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const HomeHeroBanner = ({data = []}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const fonts = useAppFonts();

  const {t} = useTranslation();

  const {width: screenWidth} = useWindowDimensions();

  const carouselWidth = screenWidth - spacing(3);
  const bannerHeight = moderateScale(250);

  if (!data.length) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Carousel
        loop={data.length > 1}
        style={{
          width: carouselWidth,
          height: bannerHeight,
        }}
        data={data}
        animation={{
          type: 'timing',
          duration: 600,
        }}
        onSnapToItem={index => setActiveIndex(index)}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.bannerContainer}>
            <ImageBackground
              source={item.imageSource}
              style={styles.backgroundImage}
              imageStyle={styles.imageStyle}
              resizeMode="cover">

              <LinearGradient
                colors={[
                  'rgba(45, 18, 10, 0.95)',
                  'rgba(45, 18, 10, 0.65)',
                  'rgba(45, 18, 10, 0.10)',
                ]}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}
                style={styles.gradient}
              />

              <View style={styles.content}>

                {/* Label */}
                <Text
                  style={[
                    styles.label,
                    {fontFamily: fonts.bold},
                  ]}
                  numberOfLines={3}
                  ellipsizeMode="tail">
                  {item.labelKey
                    ? t(item.labelKey)
                    : item.label || t('home.hero.defaultLabel')}
                </Text>

                {/* Title */}
                <Text
                  style={[
                    styles.title,
                    {fontFamily: fonts.bold},
                  ]}>
                  {item.titleKey
                    ? t(item.titleKey)
                    : item.title}
                </Text>

                {/* Description */}
                <Text
                  style={[
                    styles.description,
                    {fontFamily: fonts.regular},
                  ]}
                  numberOfLines={2}
                  ellipsizeMode="tail">
                  {item.descriptionKey
                    ? t(item.descriptionKey)
                    : item.description}
                </Text>

                {/* Button */}
                <Pressable
                  style={({pressed}) => [
                    styles.button,
                    pressed && styles.buttonPressed,
                  ]}
                  onPress={item.onPress}
                  android_ripple={{color: '#FFFFFF30'}}>

                  <Text
                    style={[
                      styles.buttonText,
                      {fontFamily: fonts.semiBold},
                    ]}>
                    {item.buttonTitleKey
                      ? t(item.buttonTitleKey)
                      : item.buttonTitle || t('home.hero.defaultButton')}
                  </Text>

                </Pressable>

              </View>
            </ImageBackground>
          </View>
        )}
      />

      {/* Pagination Dots */}
      <View style={styles.pagination}>
        {data.map((item, index) => (
          <View
            key={item.id || index}
            style={[
              styles.dot,
              activeIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

export default HomeHeroBanner;

const styles = StyleSheet.create(theme => ({
  container: {
    width: '100%',
    alignItems: 'center',
  },

  bannerContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    borderRadius: moderateScale(8),
    backgroundColor: theme.colors.primary,
    elevation: 3,
  },

  backgroundImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
  },

  imageStyle: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(8),
  },

  gradient: {
    ...StyleSheet.absoluteFillObject,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingHorizontal: spacing(3.2),
    paddingVertical: spacing(3),
  },

  label: {
    fontFamily: theme.typography.fontFamily.bold,
    color: '#F4DEC0',
    fontSize: fontSize(12),
    lineHeight: fontSize(18),
    letterSpacing: 2,
    maxWidth: '85%',
    marginBottom: spacing(1.3),
  },

  title: {
    fontFamily: theme.typography.fontFamily.bold,
    color: '#FFFFFF',
    fontSize: fontSize(27),
    lineHeight: fontSize(32),
    maxWidth: '95%',
    marginBottom: spacing(1.3),
  },

  description: {
    fontFamily: theme.typography.fontFamily.regular,
    color: '#FFFFFF',
    fontSize: fontSize(12),
    lineHeight: fontSize(20),
    maxWidth: '92%',
    opacity: 0.95,
    marginBottom: spacing(2.2),
  },

  button: {
    borderWidth: 1,
    borderColor: '#F4DEC0',
    borderRadius: moderateScale(30),
    paddingHorizontal: spacing(2.8),
    paddingVertical: spacing(1.3),
    overflow: 'hidden',
    backgroundColor: '#5C230DCC',
  },

  buttonPressed: {
    opacity: 0.7,
  },

  buttonText: {
    fontFamily: theme.typography.fontFamily.semiBold,
    color: '#FFFFFF',
    fontSize: fontSize(13),
  },

  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing(1.5),
    gap: spacing(0.7),
  },

  dot: {
    width: moderateScale(7),
    height: moderateScale(7),
    borderRadius: moderateScale(10),
    backgroundColor: '#C9BDB5',
  },

  activeDot: {
    width: moderateScale(22),
    backgroundColor: '#61230F',
  },
}));

















// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   ImageBackground,
//   Pressable,
//   useWindowDimensions,
// } from 'react-native';

// import {Carousel} from 'react-native-reanimated-carousel';
// import LinearGradient from 'react-native-linear-gradient';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// const HomeHeroBanner = ({data = []}) => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   const fonts = useAppFonts();

//   const {width: screenWidth} = useWindowDimensions();

//   const carouselWidth = screenWidth - spacing(3);
//   const bannerHeight = moderateScale(250);

//   if (!data.length) {
//     return null;
//   }

//   return (
//     <View style={styles.container}>
//       <Carousel
//         loop={data.length > 1}
//         style={{
//           width: carouselWidth,
//           height: bannerHeight,
//         }}
//         data={data}
//         animation={{
//           type: 'timing',
//           duration: 600,
//         }}
//         onSnapToItem={index => setActiveIndex(index)}
//         keyExtractor={item => item.id}
//         renderItem={({item}) => (
//           <View style={styles.bannerContainer}>
//             <ImageBackground
//               source={item.imageSource}
//               style={styles.backgroundImage}
//               imageStyle={styles.imageStyle}
//               resizeMode="cover">

//               <LinearGradient
//                 colors={[
//                   'rgba(45, 18, 10, 0.95)',
//                   'rgba(45, 18, 10, 0.65)',
//                   'rgba(45, 18, 10, 0.10)',
//                 ]}
//                 start={{x: 0, y: 0}}
//                 end={{x: 1, y: 0}}
//                 style={styles.gradient}
//               />

//               <View style={styles.content}>

//                 {/* Label */}
//                 <Text
//                   style={[
//                     styles.label,
//                     {fontFamily: fonts.bold},
//                   ]}
//                   numberOfLines={3}
//                   ellipsizeMode="tail">
//                   {item.label || 'BRAHMIN COMMUNITY'}
//                 </Text>

//                 {/* Title */}
//                 <Text
//                   style={[
//                     styles.title,
//                     {fontFamily: fonts.bold},
//                   ]}>
//                   {item.title}
//                 </Text>

//                 {/* Description */}
//                 <Text
//                   style={[
//                     styles.description,
//                     {fontFamily: fonts.regular},
//                   ]}
//                   numberOfLines={2}
//                   ellipsizeMode="tail">
//                   {item.description}
//                 </Text>

//                 {/* Button */}
//                 <Pressable
//                   style={({pressed}) => [
//                     styles.button,
//                     pressed && styles.buttonPressed,
//                   ]}
//                   onPress={item.onPress}
//                   android_ripple={{color: '#FFFFFF30'}}>

//                   <Text
//                     style={[
//                       styles.buttonText,
//                       {fontFamily: fonts.semiBold},
//                     ]}>
//                     {item.buttonTitle || 'Become a Member'}
//                   </Text>

//                 </Pressable>

//               </View>
//             </ImageBackground>
//           </View>
//         )}
//       />

//       {/* Pagination Dots */}
//       <View style={styles.pagination}>
//         {data.map((item, index) => (
//           <View
//             key={item.id || index}
//             style={[
//               styles.dot,
//               activeIndex === index && styles.activeDot,
//             ]}
//           />
//         ))}
//       </View>
//     </View>
//   );
// };

// export default HomeHeroBanner;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     width: '100%',
//     alignItems: 'center',
//   },

//   bannerContainer: {
//     flex: 1,
//     width: '100%',
//     height: '100%',
//     overflow: 'hidden',
//     borderRadius: moderateScale(8),
//     backgroundColor: theme.colors.primary,
//     elevation: 3,
//   },

//   backgroundImage: {
//     width: '100%',
//     height: '100%',
//     justifyContent: 'center',
//   },

//   imageStyle: {
//     width: '100%',
//     height: '100%',
//     borderRadius: moderateScale(8),
//   },

//   gradient: {
//     ...StyleSheet.absoluteFillObject,
//   },

//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'flex-start',
//     paddingHorizontal: spacing(3.2),
//     paddingVertical: spacing(3),
//   },

//   label: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: '#F4DEC0',
//     fontSize: fontSize(12),
//     lineHeight: fontSize(18),
//     letterSpacing: 2,
//     maxWidth: '85%',
//     marginBottom: spacing(1.3),
//   },

//   title: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: '#FFFFFF',
//     fontSize: fontSize(27),
//     lineHeight: fontSize(32),
//     maxWidth: '95%',
//     marginBottom: spacing(1.3),
//   },

//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: '#FFFFFF',
//     fontSize: fontSize(12),
//     lineHeight: fontSize(20),
//     maxWidth: '92%',
//     opacity: 0.95,
//     marginBottom: spacing(2.2),
//   },

//   button: {
//     borderWidth: 1,
//     borderColor: '#F4DEC0',
//     borderRadius: moderateScale(30),
//     paddingHorizontal: spacing(2.8),
//     paddingVertical: spacing(1.3),
//     overflow: 'hidden',
//     backgroundColor: '#5C230DCC',
//   },

//   buttonPressed: {
//     opacity: 0.7,
//   },

//   buttonText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: '#FFFFFF',
//     fontSize: fontSize(13),
//   },

//   pagination: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: spacing(1.5),
//     gap: spacing(0.7),
//   },

//   dot: {
//     width: moderateScale(7),
//     height: moderateScale(7),
//     borderRadius: moderateScale(10),
//     backgroundColor: '#C9BDB5',
//   },

//   activeDot: {
//     width: moderateScale(22),
//     backgroundColor: '#61230F',
//   },
// }));























// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   ImageBackground,
//   Pressable,
//   useWindowDimensions,
// } from 'react-native';

// import {Carousel} from 'react-native-reanimated-carousel';
// import LinearGradient from 'react-native-linear-gradient';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const HomeHeroBanner = ({data = []}) => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   const {width: screenWidth} = useWindowDimensions();

//   const carouselWidth = screenWidth - spacing(3);
//   const bannerHeight = moderateScale(250);

//   if (!data.length) {
//     return null;
//   }

//   return (
//     <View style={styles.container}>
//       <Carousel
//         loop={data.length > 1}
//         style={{
//           width: carouselWidth,
//           height: bannerHeight,
//         }}
//         data={data}
//         animation={{
//           type: 'timing',
//           duration: 600,
//         }}
//         onSnapToItem={index => setActiveIndex(index)}
//         keyExtractor={item => item.id}
//         renderItem={({item}) => (
//           <View style={styles.bannerContainer}>
//             <ImageBackground
//               source={item.imageSource}
//               style={styles.backgroundImage}
//               imageStyle={styles.imageStyle}
//               resizeMode="cover">

//               <LinearGradient
//                 colors={[
//                   'rgba(45, 18, 10, 0.95)',
//                   'rgba(45, 18, 10, 0.65)',
//                   'rgba(45, 18, 10, 0.10)',
//                 ]}
//                 start={{x: 0, y: 0}}
//                 end={{x: 1, y: 0}}
//                 style={styles.gradient}
//               />

//               <View style={styles.content}>
//                 {/* Label - Maximum 3 lines */}
//                 <Text
//                   style={styles.label}
//                   numberOfLines={3}
//                   ellipsizeMode="tail">
//                   {item.label || 'BRAHMIN COMMUNITY'}
//                 </Text>

//                 {/* Title */}
//                 <Text style={styles.title}>
//                   {item.title}
//                 </Text>

//                 {/* Description - Maximum 2 lines */}
//                 <Text
//                   style={styles.description}
//                   numberOfLines={2}
//                   ellipsizeMode="tail">
//                   {item.description}
//                 </Text>

//                 {/* Button */}
//                 <Pressable
//                   style={({pressed}) => [
//                     styles.button,
//                     pressed && styles.buttonPressed,
//                   ]}
//                   onPress={item.onPress}
//                   android_ripple={{color: '#FFFFFF30'}}>

//                   <Text style={styles.buttonText}>
//                     {item.buttonTitle || 'Become a Member'}
//                   </Text>
//                 </Pressable>
//               </View>
//             </ImageBackground>
//           </View>
//         )}
//       />

//       {/* Pagination Dots */}
//       <View style={styles.pagination}>
//         {data.map((item, index) => (
//           <View
//             key={item.id || index}
//             style={[
//               styles.dot,
//               activeIndex === index && styles.activeDot,
//             ]}
//           />
//         ))}
//       </View>
//     </View>
//   );
// };

// export default HomeHeroBanner;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     width: '100%',
//     alignItems: 'center',
//   },

//   bannerContainer: {
//     flex: 1,
//     width: '100%',
//     height: '100%',
//     overflow: 'hidden',
//     borderRadius: moderateScale(8),
//     backgroundColor: theme.colors.primary,
//     elevation: 3,
//   },

//   backgroundImage: {
//     width: '100%',
//     height: '100%',
//     justifyContent: 'center',
//   },

//   imageStyle: {
//     width: '100%',
//     height: '100%',
//     borderRadius: moderateScale(8),
//   },

//   gradient: {
//     ...StyleSheet.absoluteFillObject,
//   },

//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'flex-start',
//     paddingHorizontal: spacing(3.2),
//     paddingVertical: spacing(3),
//   },

//   label: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: '#F4DEC0',
//     fontSize: fontSize(12),
//     lineHeight: fontSize(18),
//     letterSpacing: 2,
//     maxWidth: '85%',
//     marginBottom: spacing(1.3),
//   },

//   title: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: '#FFFFFF',
//     fontSize: fontSize(27),
//     lineHeight: fontSize(32),
//     maxWidth: '95%',
//     marginBottom: spacing(1.3),
//   },

//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: '#FFFFFF',
//     fontSize: fontSize(12),
//     lineHeight: fontSize(20),
//     maxWidth: '92%',
//     opacity: 0.95,
//     marginBottom: spacing(2.2),
//   },

//   button: {
//     borderWidth: 1,
//     borderColor: '#F4DEC0',
//     borderRadius: moderateScale(30),
//     paddingHorizontal: spacing(2.8),
//     paddingVertical: spacing(1.3),
//     overflow: 'hidden',
//     backgroundColor:"#5C230DCC"
//   },

//   buttonPressed: {
//     opacity: 0.7,
//   },

//   buttonText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: '#FFFFFF',
//     fontSize: fontSize(13),
//   },

//   pagination: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: spacing(1.5),
//     gap: spacing(0.7),
//   },

//   dot: {
//     width: moderateScale(7),
//     height: moderateScale(7),
//     borderRadius: moderateScale(10),
//     backgroundColor: '#C9BDB5',
//   },

//   activeDot: {
//     width: moderateScale(22),
//     backgroundColor: '#61230F',
//   },
// }));















// // import React, {useState} from 'react';

// // import {
// //   View,
// //   Text,
// //   ImageBackground,
// //   Pressable,
// //   useWindowDimensions,
// // } from 'react-native';

// // import {Carousel} from 'react-native-reanimated-carousel';
// // import LinearGradient from 'react-native-linear-gradient';

// // import {StyleSheet} from 'react-native-unistyles';

// // import {
// //   moderateScale,
// //   fontSize,
// //   spacing,
// // } from '../../hooks/responsive';

// // const HomeHeroBanner = ({data = []}) => {
// //   const [activeIndex, setActiveIndex] = useState(0);

// //   const {width: screenWidth} = useWindowDimensions();

// //   const carouselWidth = screenWidth - spacing(3);
// //   const bannerHeight = moderateScale(240);

// //   if (!data.length) {
// //     return null;
// //   }

// //   return (
// //     <View style={styles.container}>
// //       <Carousel
// //         loop={data.length > 1}
// //         style={{
// //           width: carouselWidth,
// //           height: bannerHeight,
// //         }}
// //         data={data}
// //         animation={{
// //           type: 'timing',
// //           duration: 600,
// //         }}
// //         onSnapToItem={index => setActiveIndex(index)}
// //         keyExtractor={item => item.id}
// //         renderItem={({item}) => (
// //           <View style={styles.bannerContainer}>
// //             <ImageBackground
// //               source={item.imageSource}
// //               style={styles.backgroundImage}
// //               imageStyle={styles.imageStyle}
// //               resizeMode="cover">

// //               <LinearGradient
// //                 colors={[
// //                   'rgba(45, 18, 10, 0.95)',
// //                   'rgba(45, 18, 10, 0.65)',
// //                   'rgba(45, 18, 10, 0.10)',
// //                 ]}
// //                 start={{x: 0, y: 0}}
// //                 end={{x: 1, y: 0}}
// //                 style={styles.gradient}
// //               />

// //               <View style={styles.content}>
// //                 {/* Label - Maximum 3 lines */}
// //                 <Text
// //                   style={styles.label}
// //                   numberOfLines={3}
// //                   ellipsizeMode="tail">
// //                   {item.label || 'BRAHMIN COMMUNITY'}
// //                 </Text>

// //                 {/* Title */}
// //                 <Text style={styles.title}>
// //                   {item.title}
// //                 </Text>

// //                 {/* Description - Maximum 2 lines */}
// //                 <Text
// //                   style={styles.description}
// //                   numberOfLines={2}
// //                   ellipsizeMode="tail">
// //                   {item.description}
// //                 </Text>

// //                 {/* Button */}
// //                 <Pressable
// //                   style={({pressed}) => [
// //                     styles.button,
// //                     pressed && styles.buttonPressed,
// //                   ]}
// //                   onPress={item.onPress}
// //                   android_ripple={{color: '#FFFFFF30'}}>

// //                   <Text style={styles.buttonText}>
// //                     {item.buttonTitle || 'Become a Member'}
// //                   </Text>
// //                 </Pressable>
// //               </View>
// //             </ImageBackground>
// //           </View>
// //         )}
// //       />

// //       {/* Pagination Dots */}
// //       <View style={styles.pagination}>
// //         {data.map((item, index) => (
// //           <View
// //             key={item.id || index}
// //             style={[
// //               styles.dot,
// //               activeIndex === index && styles.activeDot,
// //             ]}
// //           />
// //         ))}
// //       </View>
// //     </View>
// //   );
// // };

// // export default HomeHeroBanner;

// // const styles = StyleSheet.create(theme => ({
// //   container: {
// //     width: '100%',
// //     alignItems: 'center',
// //   },

// //   bannerContainer: {
// //     flex: 1,
// //     width: '100%',
// //     height: '100%',
// //     overflow: 'hidden',
// //     borderRadius: moderateScale(8),
// //     backgroundColor: theme.colors.primary,
// //     elevation: 3,
// //   },

// //   backgroundImage: {
// //     width: '100%',
// //     height: '100%',
// //     justifyContent: 'center',
// //   },

// //   imageStyle: {
// //     width: '100%',
// //     height: '100%',
// //     borderRadius: moderateScale(8),
// //   },

// //   gradient: {
// //     ...StyleSheet.absoluteFillObject,
// //   },

 
// // content: {
// //   flex: 1,
// //   justifyContent: 'center',
// //   alignItems: 'flex-start',
// //   paddingHorizontal: spacing(3),
// //   paddingVertical: spacing(2.5),
// // },

// // label: {
// //   fontFamily: theme.typography.fontFamily.bold,
// //   color: '#F4DEC0',
// //   fontSize: fontSize(11),
// //   lineHeight: fontSize(17),
// //   letterSpacing: 1.8,
// //   maxWidth: '85%',
// //   marginBottom: spacing(1),
// // },

// // title: {
// //   fontFamily: theme.typography.fontFamily.bold,
// //   color: '#FFFFFF',
// //   fontSize: fontSize(23),
// //   lineHeight: fontSize(29),
// //   maxWidth: '95%',
// //   marginBottom: spacing(1),
// // },

// // description: {
// //   fontFamily: theme.typography.fontFamily.regular,
// //   color: '#FFFFFF',
// //   fontSize: fontSize(13),
// //   lineHeight: fontSize(19),
// //   maxWidth: '92%',
// //   opacity: 0.95,
// //   marginBottom: spacing(1.8),
// // },

// // button: {
// //   borderWidth: 1,
// //   borderColor: '#F4DEC0',
// //   borderRadius: moderateScale(30),
// //   paddingHorizontal: spacing(2.5),
// //   paddingVertical: spacing(1.1),
// //   overflow: 'hidden',
// // },

// // buttonText: {
// //   fontFamily: theme.typography.fontFamily.semiBold,
// //   color: '#FFFFFF',
// //   fontSize: fontSize(12),
// // },

// //   pagination: {
// //     flexDirection: 'row',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: spacing(1.5),
// //     gap: spacing(0.7),
// //   },

// //   dot: {
// //     width: moderateScale(7),
// //     height: moderateScale(7),
// //     borderRadius: moderateScale(10),
// //     backgroundColor: '#C9BDB5',
// //   },

// //   activeDot: {
// //     width: moderateScale(22),
// //     backgroundColor: '#61230F',
// //   },
// // }));

















// // import React, {useState} from 'react';

// // import {
// //   View,
// //   Text,
// //   ImageBackground,
// //   Pressable,
// //   useWindowDimensions,
// // } from 'react-native';

// // import {Carousel} from 'react-native-reanimated-carousel';
// // import LinearGradient from 'react-native-linear-gradient';

// // import {StyleSheet} from 'react-native-unistyles';

// // import {
// //   moderateScale,
// //   fontSize,
// //   spacing,
// // } from '../../hooks/responsive';

// // const HomeHeroBanner = ({data = []}) => {
// //   const [activeIndex, setActiveIndex] = useState(0);

// //   const {width: screenWidth} = useWindowDimensions();

// //   const carouselWidth = screenWidth - spacing(3);
// //   const bannerHeight = moderateScale(250);

// //   if (!data.length) {
// //     return null;
// //   }

// //   return (
// //     <View style={styles.container}>
// //       <Carousel
// //         loop={data.length > 1}
// //         style={{
// //           width: carouselWidth,
// //           height: bannerHeight,
// //         }}
// //         data={data}
// //         animation={{
// //           type: 'timing',
// //           duration: 600,
// //         }}
// //         onSnapToItem={index => setActiveIndex(index)}
// //         keyExtractor={item => item.id}
// //         renderItem={({item}) => (
// //           <View style={styles.bannerContainer}>
// //             <ImageBackground
// //               source={item.imageSource}
// //               style={styles.backgroundImage}
// //               imageStyle={styles.imageStyle}
// //               resizeMode="cover">

// //               <LinearGradient
// //                 colors={[
// //                   'rgba(45, 18, 10, 0.95)',
// //                   'rgba(45, 18, 10, 0.65)',
// //                   'rgba(45, 18, 10, 0.10)',
// //                 ]}
// //                 start={{x: 0, y: 0}}
// //                 end={{x: 1, y: 0}}
// //                 style={styles.gradient}
// //               />

// //               <View style={styles.content}>
// //                 {/* Label - Maximum 3 lines */}
// //                 <Text
// //                   style={styles.label}
// //                   numberOfLines={3}
// //                   ellipsizeMode="tail">
// //                   {item.label || 'BRAHMIN COMMUNITY'}
// //                 </Text>

// //                 {/* Title */}
// //                 <Text style={styles.title}>
// //                   {item.title}
// //                 </Text>

// //                 {/* Description - Maximum 2 lines */}
// //                 <Text
// //                   style={styles.description}
// //                   numberOfLines={2}
// //                   ellipsizeMode="tail">
// //                   {item.description}
// //                 </Text>

// //                 {/* Button */}
// //                 <Pressable
// //                   style={({pressed}) => [
// //                     styles.button,
// //                     pressed && styles.buttonPressed,
// //                   ]}
// //                   onPress={item.onPress}
// //                   android_ripple={{color: '#FFFFFF30'}}>

// //                   <Text style={styles.buttonText}>
// //                     {item.buttonTitle || 'Become a Member'}
// //                   </Text>
// //                 </Pressable>
// //               </View>
// //             </ImageBackground>
// //           </View>
// //         )}
// //       />

// //       {/* Pagination */}
// //       <View style={styles.pagination}>
// //         {data.map((item, index) => (
// //           <View
// //             key={item.id || index}
// //             style={[
// //               styles.dot,
// //               activeIndex === index && styles.activeDot,
// //             ]}
// //           />
// //         ))}
// //       </View>
// //     </View>
// //   );
// // };

// // export default HomeHeroBanner;

// // const styles = StyleSheet.create(theme => ({
// //   container: {
// //     width: '100%',
// //     alignItems: 'center',
// //   },

// //   bannerContainer: {
// //     flex: 1,
// //     width: '100%',
// //     height: '100%',
// //     overflow: 'hidden',
// //     borderRadius: moderateScale(5),
// //     backgroundColor: theme.colors.primary,
// //     elevation: 3,
// //   },

// //   backgroundImage: {
// //     width: '100%',
// //     height: '100%',
// //     justifyContent: 'center',
// //   },

// //   imageStyle: {
// //     width: '100%',
// //     height: '100%',
// //     borderRadius: moderateScale(5),
// //   },

// //   gradient: {
// //     ...StyleSheet.absoluteFillObject,
// //   },

// //   content: {
// //     flex: 1,
// //     justifyContent: 'center',
// //     alignItems: 'flex-start',
// //     paddingHorizontal: spacing(2.2),
// //     paddingVertical: spacing(2),
// //   },

// //   label: {
// //     fontFamily: theme.typography.fontFamily.bold,
// //     color: '#F4DEC0',
// //     fontSize: fontSize(10),
// //     lineHeight: fontSize(15),
// //     letterSpacing: 1.5,
// //     maxWidth: '85%',
// //     marginBottom: spacing(0.8),
// //   },

// //   title: {
// //     fontFamily: theme.typography.fontFamily.bold,
// //     color: '#FFFFFF',
// //     fontSize: fontSize(20),
// //     lineHeight: fontSize(25),
// //     maxWidth: '95%',
// //     marginBottom: spacing(0.8),
// //   },

// //   description: {
// //     fontFamily: theme.typography.fontFamily.regular,
// //     color: '#FFFFFF',
// //     fontSize: fontSize(11),
// //     lineHeight: fontSize(16),
// //     maxWidth: '95%',
// //     opacity: 0.95,
// //     marginBottom: spacing(1.5),
// //   },

// //   button: {
// //     borderWidth: 1,
// //     borderColor: '#F4DEC0',
// //     borderRadius: moderateScale(25),
// //     paddingHorizontal: spacing(2),
// //     paddingVertical: spacing(0.8),
// //     overflow: 'hidden',
// //   },

// //   buttonPressed: {
// //     opacity: 0.7,
// //   },

// //   buttonText: {
// //     fontFamily: theme.typography.fontFamily.semiBold,
// //     color: '#FFFFFF',
// //     fontSize: fontSize(11),
// //   },

// //   pagination: {
// //     flexDirection: 'row',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: spacing(1.5),
// //     gap: spacing(0.7),
// //   },

// //   dot: {
// //     width: moderateScale(7),
// //     height: moderateScale(7),
// //     borderRadius: moderateScale(10),
// //     backgroundColor: '#C9BDB5',
// //   },

// //   activeDot: {
// //     width: moderateScale(22),
// //     backgroundColor: '#61230F',
// //   },
// // }));























// // import React, {useState} from 'react';

// // import {
// //   View,
// //   Text,
// //   ImageBackground,
// //   Pressable,
// //   useWindowDimensions,
// // } from 'react-native';

// // import {Carousel} from 'react-native-reanimated-carousel';
// // import LinearGradient from 'react-native-linear-gradient';

// // import {StyleSheet} from 'react-native-unistyles';

// // import {
// //   moderateScale,
// //   fontSize,
// //   spacing,
// // } from '../../hooks/responsive';

// // const HomeHeroBanner = ({data = []}) => {
// //   const [activeIndex, setActiveIndex] = useState(0);

// //   const {width: screenWidth} = useWindowDimensions();

// //   const carouselWidth = screenWidth - spacing(3);
// //   const bannerHeight = moderateScale(210);

// //   if (!data.length) {
// //     return null;
// //   }

// //   return (
// //     <View style={styles.container}>

// //       {/* Banner Carousel */}
// //       <Carousel
// //         loop={data.length > 1}
// //         style={{
// //           width: carouselWidth,
// //           height: bannerHeight,
// //         }}
// //         data={data}
// //         animation={{
// //           type: 'timing',
// //           duration: 600,
// //         }}
// //         onSnapToItem={index => setActiveIndex(index)}
// //         keyExtractor={item => item.id}
// //         renderItem={({item}) => (
// //           <View style={styles.bannerContainer}>

// //             <ImageBackground
// //               source={item.imageSource}
// //               style={styles.backgroundImage}
// //               imageStyle={styles.imageStyle}
// //               resizeMode="cover">

// //               {/* Left to Right Gradient */}
// //               <LinearGradient
// //                 colors={[
// //                   'rgba(45, 18, 10, 0.95)',
// //                   'rgba(45, 18, 10, 0.65)',
// //                   'rgba(45, 18, 10, 0.10)',
// //                 ]}
// //                 start={{x: 0, y: 0}}
// //                 end={{x: 1, y: 0}}
// //                 style={styles.gradient}
// //               />

// //               {/* Banner Content */}
// //               <View style={styles.content}>

// //                 <Text style={styles.label}>
// //                   {item.label || 'BRAHMIN COMMUNITY'}
// //                 </Text>

// //                 <Text style={styles.title}>
// //                   {item.title}
// //                 </Text>

// //                 <Text style={styles.description}>
// //                   {item.description}
// //                 </Text>

// //                 <Pressable
// //                   style={({pressed}) => [
// //                     styles.button,
// //                     pressed && styles.buttonPressed,
// //                   ]}
// //                   onPress={item.onPress}
// //                   android_ripple={{color: '#FFFFFF30'}}>

// //                   <Text style={styles.buttonText}>
// //                     {item.buttonTitle || 'Become a Member'}
// //                   </Text>

// //                 </Pressable>

// //               </View>
// //             </ImageBackground>

// //           </View>
// //         )}
// //       />

// //       {/* Pagination Dots */}
// //       <View style={styles.pagination}>
// //         {data.map((item, index) => (
// //           <View
// //             key={item.id || index}
// //             style={[
// //               styles.dot,
// //               activeIndex === index && styles.activeDot,
// //             ]}
// //           />
// //         ))}
// //       </View>

// //     </View>
// //   );
// // };

// // export default HomeHeroBanner;

// // const styles = StyleSheet.create(theme => ({

// //   container: {
// //     width: '100%',
// //     alignItems: 'center',
// //    // backgroundColor:'balck'
// //   },

// //   bannerContainer: {
// //     flex: 1,
// //     width: '100%',
// //     height: '100%',
// //     overflow: 'hidden',
// //     borderRadius: moderateScale(5),
// //     backgroundColor: theme.colors.primary,
// //     elevation: 3,
// //   },

// //   backgroundImage: {
// //     width: '100%',
// //     height: '100%',
// //     justifyContent: 'center',
// //   },

// //   imageStyle: {
// //     width: '100%',
// //     height: '100%',
// //     borderRadius: moderateScale(5),
// //   },

// //   gradient: {
// //     ...StyleSheet.absoluteFillObject,
// //   },

// //   content: {
// //     flex: 1,
// //     justifyContent: 'center',
// //     alignItems: 'flex-start',
// //     paddingHorizontal: spacing(2.2),
// //     paddingVertical: spacing(2),
// //   },

// //   label: {
// //     fontFamily: theme.typography.fontFamily.bold,
// //     color: '#F4DEC0',
// //     fontSize: fontSize(10),
// //     letterSpacing: 1.5,
// //     marginBottom: spacing(0.8),
// //   },

// //   title: {
// //     fontFamily: theme.typography.fontFamily.bold,
// //     color: '#FFFFFF',
// //     fontSize: fontSize(20),
// //     lineHeight: fontSize(25),
// //     maxWidth: '95%',
// //     marginBottom: spacing(0.8),
// //   },

// //   description: {
// //     fontFamily: theme.typography.fontFamily.regular,
// //     color: '#FFFFFF',
// //     fontSize: fontSize(11),
// //     lineHeight: fontSize(16),
// //     maxWidth: '95%',
// //     opacity: 0.95,
// //     marginBottom: spacing(1.5),
// //   },

// //   button: {
// //     borderWidth: 1,
// //     borderColor: '#F4DEC0',
// //     borderRadius: moderateScale(25),
// //     paddingHorizontal: spacing(2),
// //     paddingVertical: spacing(0.8),
// //     overflow: 'hidden',
// //   },

// //   buttonPressed: {
// //     opacity: 0.7,
// //   },

// //   buttonText: {
// //     fontFamily: theme.typography.fontFamily.semiBold,
// //     color: '#FFFFFF',
// //     fontSize: fontSize(11),
// //   },

// //   pagination: {
// //     flexDirection: 'row',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: spacing(1.5),
// //     gap: spacing(0.7),
// //   },

// //   dot: {
// //     width: moderateScale(7),
// //     height: moderateScale(7),
// //     borderRadius: moderateScale(10),
// //     backgroundColor: '#C9BDB5',
// //   },

// //   activeDot: {
// //     width: moderateScale(22),
// //     backgroundColor: '#61230F',
// //   },

// // }));






















// // import React, {useState} from 'react';

// // import {
// //   View,
// //   Text,
// //   ImageBackground,
// //   Pressable,
// //   useWindowDimensions,
// // } from 'react-native';

// // import {Carousel} from 'react-native-reanimated-carousel';
// // import LinearGradient from 'react-native-linear-gradient';

// // import {StyleSheet} from 'react-native-unistyles';

// // import {
// //   moderateScale,
// //   fontSize,
// //   spacing,
// // } from '../../hooks/responsive';

// // const HomeHeroBanner = ({data = []}) => {
// //   const [activeIndex, setActiveIndex] = useState(0);

// //   const {width: screenWidth} = useWindowDimensions();

// //   const carouselWidth = screenWidth - spacing(8);
// //   const bannerHeight = moderateScale(210);

// //   if (!data.length) {
// //     return null;
// //   }

// //   return (
// //     <View style={styles.container}>

// //       {/* Banner Carousel */}
// //       <Carousel
// //         loop={data.length > 1}
// //         style={{
// //           width: carouselWidth,
// //           height: bannerHeight,
// //         }}
// //         data={data}
// //         animation={{
// //           type: 'timing',
// //           duration: 600,
// //         }}
// //         onSnapToItem={index => setActiveIndex(index)}
// //         keyExtractor={item => item.id}
// //         renderItem={({item}) => (
// //           <View style={styles.bannerContainer}>

// //             <ImageBackground
// //               source={item.imageSource}
// //               style={styles.backgroundImage}
// //               imageStyle={styles.imageStyle}
// //               resizeMode="cover">

// //               {/* Left to Right Gradient */}
// //               <LinearGradient
// //                 colors={[
// //                   'rgba(45, 18, 10, 0.95)',
// //                   'rgba(45, 18, 10, 0.65)',
// //                   'rgba(45, 18, 10, 0.10)',
// //                 ]}
// //                 start={{x: 0, y: 0}}
// //                 end={{x: 1, y: 0}}
// //                 style={styles.gradient}
// //               />

// //               {/* Banner Content */}
// //               <View style={styles.content}>

// //                 <Text style={styles.label}>
// //                   {item.label || 'BRAHMIN COMMUNITY'}
// //                 </Text>

// //                 <Text style={styles.title}>
// //                   {item.title}
// //                 </Text>

// //                 <Text style={styles.description}>
// //                   {item.description}
// //                 </Text>

// //                 <Pressable
// //                   style={({pressed}) => [
// //                     styles.button,
// //                     pressed && styles.buttonPressed,
// //                   ]}
// //                   onPress={item.onPress}
// //                   android_ripple={{color: '#FFFFFF30'}}>

// //                   <Text style={styles.buttonText}>
// //                     {item.buttonTitle || 'Become a Member'}
// //                   </Text>

// //                 </Pressable>

// //               </View>
// //             </ImageBackground>

// //           </View>
// //         )}
// //       />

// //       {/* Pagination Dots */}
// //       <View style={styles.pagination}>
// //         {data.map((item, index) => (
// //           <View
// //             key={item.id || index}
// //             style={[
// //               styles.dot,
// //               activeIndex === index && styles.activeDot,
// //             ]}
// //           />
// //         ))}
// //       </View>

// //     </View>
// //   );
// // };

// // export default HomeHeroBanner;

// // const styles = StyleSheet.create(theme => ({

// //   container: {
   
// //     backgroundColor:'black',
// //     width: '100%',
// //     justifyContent:'center',
// //     alignItems:'center'
// //   },

// //   bannerContainer: {
// //     flex: 1,
// //     overflow: 'hidden',
// //     borderRadius: moderateScale(5),
// //     backgroundColor: theme.colors.primary,
// //     elevation: 3,
// //   },

// //   backgroundImage: {
// //     flex: 1,
// //     justifyContent: 'center',
// //   },

// //   imageStyle: {
// //     borderRadius: moderateScale(5),
// //   },

// //   gradient: {
// //     ...StyleSheet.absoluteFillObject,
// //   },

// //   content: {
// //     flex: 1,
// //     justifyContent: 'center',
// //     alignItems: 'flex-start',
// //     paddingHorizontal: spacing(2.2),
// //     paddingVertical: spacing(2),
// //   },

// //   label: {
// //     fontFamily: theme.typography.fontFamily.bold,
// //     color: '#F4DEC0',
// //     fontSize: fontSize(10),
// //     letterSpacing: 1.5,
// //     marginBottom: spacing(0.8),
// //   },

// //   title: {
// //     fontFamily: theme.typography.fontFamily.bold,
// //     color: '#FFFFFF',
// //     fontSize: fontSize(20),
// //     lineHeight: fontSize(25),
// //     maxWidth: '95%',
// //     marginBottom: spacing(0.8),
// //   },

// //   description: {
// //     fontFamily: theme.typography.fontFamily.regular,
// //     color: '#FFFFFF',
// //     fontSize: fontSize(11),
// //     lineHeight: fontSize(16),
// //     maxWidth: '95%',
// //     opacity: 0.95,
// //     marginBottom: spacing(1.5),
// //   },

// //   button: {
// //     borderWidth: 1,
// //     borderColor: '#F4DEC0',
// //     borderRadius: moderateScale(25),
// //     paddingHorizontal: spacing(2),
// //     paddingVertical: spacing(0.8),
// //     overflow: 'hidden',
// //   },

// //   buttonPressed: {
// //     opacity: 0.7,
// //   },

// //   buttonText: {
// //     fontFamily: theme.typography.fontFamily.semiBold,
// //     color: '#FFFFFF',
// //     fontSize: fontSize(11),
// //   },

// //   pagination: {
// //     flexDirection: 'row',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     marginTop: spacing(1.5),
// //     gap: spacing(0.7),
// //   },

// //   dot: {
// //     width: moderateScale(7),
// //     height: moderateScale(7),
// //     borderRadius: moderateScale(10),
// //     backgroundColor: '#C9BDB5',
// //   },

// //   activeDot: {
// //     width: moderateScale(22),
// //     backgroundColor: '#61230F',
// //   },

// // }));











// // import React from 'react';

// // import {
// //   View,
// //   Text,
// //   ImageBackground,
// //   Pressable,
// // } from 'react-native';

// // import {StyleSheet} from 'react-native-unistyles';

// // import {
// //   moderateScale,
// //   fontSize,
// //   spacing,
// // } from '../../hooks/responsive';

// // const HomeHeroBanner = ({
// //   imageSource,
// //   title = 'Preserving Our Heritage, Strengthening Our Community',
// //   description = 'A unified platform to connect, collaborate and grow together.',
// //   buttonTitle = 'Become a Member',
// //   onPress,
// // }) => {
// //   return (
// //     <View style={styles.container}>

// //       <ImageBackground
// //         source={imageSource}
// //         style={styles.backgroundImage}
// //         imageStyle={styles.imageStyle}
// //         resizeMode="cover">

// //         {/* Dark Overlay */}
// //         <View style={styles.overlay} />

// //         {/* Banner Content */}
// //         <View style={styles.content}>

// //           <Text style={styles.label}>
// //             BRAHMIN COMMUNITY
// //           </Text>

// //           <Text style={styles.title}>
// //             {title}
// //           </Text>

// //           <Text style={styles.description}>
// //             {description}
// //           </Text>

// //           {/* Become a Member Button */}
// //           <Pressable
// //             style={({pressed}) => [
// //               styles.button,
// //               pressed && styles.buttonPressed,
// //             ]}
// //             onPress={onPress}
// //             android_ripple={{color: '#FFFFFF30'}}>

// //             <Text style={styles.buttonText}>
// //               {buttonTitle}
// //             </Text>

// //           </Pressable>

// //         </View>

// //       </ImageBackground>

// //     </View>
// //   );
// // };

// // // Styles
// // const styles = StyleSheet.create(theme => ({

// //   container: {
// //     width: '100%',
// //     aspectRatio: 1.52,
// //     minHeight: moderateScale(170),
// //     maxHeight: moderateScale(230),
// //     overflow: 'hidden',
// //     borderRadius: moderateScale(3),
// //     backgroundColor: theme.colors.primary,
// //     elevation: 3,
// //   },

// //   backgroundImage: {
// //     flex: 1,
// //     justifyContent: 'center',
// //   },

// //   imageStyle: {
// //     borderRadius: moderateScale(3),
// //   },

// //   // Dark Overlay
// //   overlay: {
// //     ...StyleSheet.absoluteFillObject,
// //     backgroundColor: 'rgba(45, 18, 10, 0.58)',
// //   },

// //   // Content
// //   content: {
// //     flex: 1,
// //     justifyContent: 'center',
// //     alignItems: 'flex-start',
// //     paddingHorizontal: spacing(2.2),
// //     paddingVertical: spacing(2),
// //   },

// //   label: {
// //     color: '#F4DEC0',
// //     fontSize: fontSize(10),
// //     fontWeight: '700',
// //     letterSpacing: 1.5,
// //     marginBottom: spacing(0.8),
// //   },

// //   title: {
// //     color: '#FFFFFF',
// //     fontSize: fontSize(20),
// //     fontWeight: '800',
// //     lineHeight: fontSize(24),
// //     maxWidth: '95%',
// //     marginBottom: spacing(0.8),
// //   },

// //   description: {
// //     color: '#FFFFFF',
// //     fontSize: fontSize(11),
// //     lineHeight: fontSize(16),
// //     maxWidth: '95%',
// //     opacity: 0.9,
// //     marginBottom: spacing(1.5),
// //   },

// //   // Button
// //   button: {
// //     borderWidth: 1,
// //     borderColor: '#F4DEC0',
// //     borderRadius: moderateScale(25),
// //     paddingHorizontal: spacing(2),
// //     paddingVertical: spacing(0.8),
// //     overflow: 'hidden',
// //   },

// //   buttonPressed: {
// //     opacity: 0.7,
// //   },

// //   buttonText: {
// //     color: '#FFFFFF',
// //     fontSize: fontSize(11),
// //     fontWeight: '600',
// //   },

// // }));

// // export default HomeHeroBanner;
