
import React from 'react';

import {
  View,
  Text,
  Image,
  StatusBar,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  scale,
  moderateScale,
  fontSize,
  spacing,
} from '../hooks/responsive';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#600D19"
        barStyle="light-content"
      />

      {/* Background Illustration */}
      <Image
        source={require('../assets/splashScreen/CircleLines.png')}
        style={styles.illustration}
        resizeMode="contain"
      />

      {/* Main Content */}
      <View style={styles.content}>

        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* App Name */}
        <Text style={styles.title}>
          Brahmin
        </Text>

        <Text style={styles.title}>
          Community
        </Text>

        {/* Tagline */}
        <Text style={styles.tagline}>
          Rooted in heritage. United for tomorrow.
        </Text>

      </View>
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.splashBackground,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  illustration: {
    position: 'absolute',
    width: scale(480),
    height: scale(480),
    alignSelf: 'center',
  },

  content: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: spacing(3),
    zIndex: 1,
  },

  logoContainer: {
    width: moderateScale(120),
    aspectRatio: 1,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing(0),
  },

  logo: {
    width: '100%',
    height: '100%',
  },

  title: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.splashText,
    fontSize: fontSize(45),
    textAlign: 'center',
    lineHeight: fontSize(60),
  },

  tagline: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.isFocused,
    fontSize: fontSize(14),
    textAlign: 'center',
    marginTop: spacing(1),
  },
}));

export default SplashScreen;






// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   StatusBar,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   scale,
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../hooks/responsive';

// const SplashScreen = () => {
//   return (
//     <View style={styles.container}>
//       <StatusBar
//         backgroundColor="#600D19"
//         barStyle="light-content"
//       />

//       {/* Background Illustration */}
//       <Image
//         source={require('../assets/splashScreen/CircleLines.png')}
//         style={styles.illustration}
//         resizeMode="contain"
//       />

//       {/* Main Content */}
//       <View style={styles.content}>

//         {/* Logo */}
//         <View style={styles.logoContainer}>
//           <Image
//             source={require('../assets/images/logo.png')}
//             style={styles.logo}
//             resizeMode="contain"
//           />
//         </View>

//         {/* App Name */}
//         <Text style={styles.title}>
//           Brahmin
//         </Text>

//         <Text style={styles.title}>
//           Community
//         </Text>

      
       

//         {/* Tagline */}
//         <Text style={styles.tagline}>
//           Rooted in heritage. United for tomorrow.
//         </Text>

//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.splashBackground,
//     justifyContent: 'center',
//     alignItems: 'center',
//     overflow: 'hidden',
//   },

//   illustration: {
//     position: 'absolute',
//     width: scale(480),
//     height: scale(480),
//     alignSelf: 'center',
//   },

//   content: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     width: '100%',
//     paddingHorizontal: spacing(3),
//     zIndex: 1,
//   },

//   logoContainer: {
//     width: moderateScale(120),
//     aspectRatio: 1,
//     borderRadius: 999,
//    // backgroundColor: theme.colors.splashLogoBackground,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: spacing(0),
//   },

//   logo: {
//     width: '100%',
//     height: '100%',
//   },

//   title: {
//     color: theme.colors.splashText,
//     fontSize: fontSize(45),
//     fontWeight: '800',
//     textAlign: 'center',
//     lineHeight: fontSize(60),
//   },

 
//   tagline: {
//     color: theme.colors.isFocused,
//     fontSize: fontSize(14),
//     textAlign: 'center',
//     marginTop: spacing(1),
//   },
// }));

// export default SplashScreen;











// import {  Image, Text, View } from 'react-native'
// import React from 'react'
// import {StyleSheet} from "react-native-unistyles";


// const SplashScreen = () => {
//   return (
//     <View style={styles.mainConatiner}>
//       <Image
//          source={require('../assets/splashScreen/CircleLines.png')}
//          style={styles.illustration}
//          resizeMode="contain"
//         />

    
//     </View>
//   )
// }

// export default SplashScreen

// const styles = StyleSheet.create(theme=>({
//     mainConatiner:{
//         flex:1,
//         backgroundColor:theme.colors.primary,
//         justifyContent:'center',
//         alignItems:'center',

//     },
//     illustration:{


//     }
// }))