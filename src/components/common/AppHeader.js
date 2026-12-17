
import React from 'react';

import {
  View,
  Text,
  Pressable,
  Image,
} from 'react-native';

import {
  Menu,
  Bell,
} from 'lucide-react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const AppHeader = ({navigation, onNotificationPress}) => {

  const fonts = useAppFonts();

  // Open Drawer
  const openDrawer = () => {
    navigation?.getParent()?.openDrawer();
  };

  // Open Notifications
  const handleNotificationPress = () => {
    if (onNotificationPress) {
      onNotificationPress();
    } else {
      navigation?.navigate('Notifications');
    }
  };

  return (
    <View style={styles.container}>

      {/* Menu Button */}
      <Pressable
        onPress={openDrawer}
        style={styles.iconButton}
        hitSlop={8}>
        <Menu
          size={moderateScale(26)}
          color={styles.icon.color}
        />
      </Pressable>

      {/* Brand */}
      <View style={styles.brandContainer}>
        <Image
          source={require('../../assets/images/headerSign.png')}
          style={styles.brandImage}
          resizeMode="contain"
        />

        <Text style={[styles.brandText, {fontFamily: fonts.bold}]}>
          <Text style={styles.brahminText}>Brahmin </Text>
          <Text style={styles.communityText}>Community</Text>
        </Text>
      </View>

      {/* Notification Button */}
      <Pressable
        onPress={handleNotificationPress}
        style={styles.iconButton}
        hitSlop={8}>
        <Bell
          size={moderateScale(25)}
          color={styles.icon.color}
        />

        {/* Notification Indicator */}
        <View style={styles.notificationDot} />
      </Pressable>

    </View>
  );
};

const styles = StyleSheet.create(theme => ({

  container: {
    marginTop: 20,
    height: moderateScale(60),
    backgroundColor: theme.colors.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing(2),
    paddingTop: moderateScale(6),
  },

  iconButton: {
    width: moderateScale(38),
    height: moderateScale(38),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  icon: {
    color: theme.colors.primary,
  },

  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(0.7),
  },

  brandImage: {
    width: moderateScale(28),
    height: moderateScale(28),
  },

  brandText: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(18),
  },

  brahminText: {
    color: '#61230F',
  },

  communityText: {
    color: '#000000',
  },

  notificationDot: {
    position: 'absolute',
    top: moderateScale(5),
    right: moderateScale(4),
    width: moderateScale(8),
    height: moderateScale(8),
    borderRadius: 50,
    backgroundColor: '#E53935',
  },

}));

export default AppHeader;
















// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
//   Image,
// } from 'react-native';

// import {
//   Menu,
//   Bell,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// const AppHeader = ({navigation, onNotificationPress}) => {

//   const fonts = useAppFonts();

//   // Open Drawer
//   const openDrawer = () => {
//     navigation?.getParent()?.openDrawer();
//   };

//   // Open Notifications
//   const handleNotificationPress = () => {
//     if (onNotificationPress) {
//       onNotificationPress();
//     } else {
//       navigation?.navigate('Notifications');
//     }
//   };

//   return (
//     <View style={styles.container}>

//       {/* Menu Button */}
//       <Pressable
//         onPress={openDrawer}
//         style={styles.iconButton}
//         hitSlop={8}>
//         <Menu
//           size={moderateScale(23)}
//           color={styles.icon.color}
//         />
//       </Pressable>

//       {/* Brand */}
//       <View style={styles.brandContainer}>
//         <Image
//           source={require('../../assets/images/headerSign.png')}
//           style={styles.brandImage}
//           resizeMode="contain"
//         />

//         <Text style={[styles.brandText, {fontFamily: fonts.bold}]}>
//           <Text style={styles.brahminText}>Brahmin </Text>
//           <Text style={styles.communityText}>Community</Text>
//         </Text>
//       </View>

//       {/* Notification Button */}
//       <Pressable
//         onPress={handleNotificationPress}
//         style={styles.iconButton}
//         hitSlop={8}>
//         <Bell
//           size={moderateScale(22)}
//           color={styles.icon.color}
//         />

//         {/* Notification Indicator */}
//         <View style={styles.notificationDot} />
//       </Pressable>

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({

//   container: {
//     marginTop: 20,
//     height: moderateScale(60),
//     backgroundColor: theme.colors.secondary,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: spacing(2),
//   },

//   iconButton: {
//     width: moderateScale(38),
//     height: moderateScale(38),
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//   },

//   icon: {
//     color: theme.colors.primary,
//   },

//   brandContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(0.7),
//   },

//   brandImage: {
//     width: moderateScale(28),
//     height: moderateScale(28),
//   },

//   brandText: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(14),
//   },

//   brahminText: {
//     color: '#61230F',
//   },

//   communityText: {
//     color: '#000000',
//   },

//   notificationDot: {
//     position: 'absolute',
//     top: moderateScale(6),
//     right: moderateScale(6),
//     width: moderateScale(7),
//     height: moderateScale(7),
//     borderRadius: 50,
//     backgroundColor: '#E53935',
//   },

// }));

// export default AppHeader;















// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
//   Image,
// } from 'react-native';

// import {
//   Menu,
//   Bell,
// } from 'lucide-react-native';

// import { StyleSheet } from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const AppHeader = ({ navigation, onNotificationPress }) => {

//   // Open Drawer
//   const openDrawer = () => {
//     navigation?.getParent()?.openDrawer();
//   };

//   // Open Notifications
//   const handleNotificationPress = () => {
//     if (onNotificationPress) {
//       onNotificationPress();
//     } else {
//       navigation?.navigate('Notifications');
//     }
//   };

//   return (
//     <View style={styles.container}>

//       {/* Menu Button */}
//       <Pressable
//         onPress={openDrawer}
//         style={styles.iconButton}
//         hitSlop={8}>
//         <Menu
//           size={moderateScale(23)}
//           color={styles.icon.color}
//         />
//       </Pressable>

//       {/* Brand */}
//       {/* Brand */}
//       <View style={styles.brandContainer}>
//         <Image
//           source={require('../../assets/images/headerSign.png')}
//           style={styles.brandImage}
//           resizeMode="contain"
//         />

//         <Text style={styles.brandText}>
//           <Text style={styles.brahminText}>Brahmin </Text>
//           <Text style={styles.communityText}>Community</Text>
//         </Text>
//       </View>
//       {/* Notification Button */}
//       <Pressable
//         onPress={handleNotificationPress}
//         style={styles.iconButton}
//         hitSlop={8}>
//         <Bell
//           size={moderateScale(22)}
//           color={styles.icon.color}
//         />

//         {/* Notification Indicator */}
//         <View style={styles.notificationDot} />
//       </Pressable>

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({

//   container: {
//     marginTop:20,
//     height: moderateScale(60),
//     backgroundColor: theme.colors.secondary,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: spacing(2),
//   },

//   iconButton: {
//     width: moderateScale(38),
//     height: moderateScale(38),
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//   },

//   icon: {
//     color: theme.colors.primary,
//   },

//   brandContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(0.7),
//   },

//   brandImage: {
//     width: moderateScale(28),
//     height: moderateScale(28),
//   },

//  brandText: {
//   fontFamily: theme.typography.fontFamily.bold,
//   fontSize: fontSize(14),
// },

// brahminText: {
//   color: '#61230F',
// },

// communityText: {
//   color: '#000000',
// },
//   notificationDot: {
//     position: 'absolute',
//     top: moderateScale(6),
//     right: moderateScale(6),
//     width: moderateScale(7),
//     height: moderateScale(7),
//     borderRadius: 50,
//     backgroundColor: '#E53935',
//   },

// }));

// export default AppHeader;








// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {
//   Menu,
//   Bell,
//   Flower2,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const AppHeader = ({navigation, onNotificationPress}) => {

//   // Open Drawer
//   const openDrawer = () => {
//     navigation?.getParent()?.openDrawer();
//   };

//   // Open Notifications
//   const handleNotificationPress = () => {
//     if (onNotificationPress) {
//       onNotificationPress();
//     } else {
//       navigation?.navigate('Notifications');
//     }
//   };

//   return (
//     <View style={styles.container}>

//       {/* Menu Button */}
//       <Pressable
//         onPress={openDrawer}
//         style={styles.iconButton}
//         hitSlop={8}
//       >
//         <Menu
//           size={moderateScale(23)}
//           color={styles.icon.color}
//         />
//       </Pressable>

//       {/* Brand */}
//       <View style={styles.brandContainer}>
//         <Flower2
//           size={moderateScale(19)}
//           color={styles.brandIcon.color}
//         />

//         <Text style={styles.brandText}>
//           Brahmin Community
//         </Text>
//       </View>

//       {/* Notification Button */}
//       <Pressable
//         onPress={handleNotificationPress}
//         style={styles.iconButton}
//         hitSlop={8}
//       >
//         <Bell
//           size={moderateScale(22)}
//           color={styles.icon.color}
//         />

//         {/* Notification Indicator */}
//         <View style={styles.notificationDot} />
//       </Pressable>

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     height: moderateScale(58),
//     backgroundColor: theme.colors.secondary,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: spacing(2),
//   },

//   iconButton: {
//     width: moderateScale(38),
//     height: moderateScale(38),
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//   },

//   icon: {
//     color: theme.colors.primary,
//   },

//   brandContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(0.7),
//   },

//   brandIcon: {
//     color: theme.colors.splashGold,
//   },

//   brandText: {
//     fontSize: fontSize(14),
//     fontWeight: '800',
//     color: theme.colors.primary,
//   },

//   notificationDot: {
//     position: 'absolute',
//     top: moderateScale(6),
//     right: moderateScale(6),
//     width: moderateScale(7),
//     height: moderateScale(7),
//     borderRadius: 50,
//     backgroundColor: '#E53935',
//   },
// }));

// export default AppHeader;
