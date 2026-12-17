
import React, {useState} from 'react';

import {
  View,
  Text,
  Pressable,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';

import {
  createDrawerNavigator,
} from '@react-navigation/drawer';

import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {useTranslation} from 'react-i18next';

import {
  Home,
  Info,
  Target,
  Users,
  Megaphone,
  CalendarDays,
  Image as ImageIcon,
  FileText,
  Phone,
  ChevronRight,
  Languages,
} from 'lucide-react-native';

import {useLanguage} from '../context/LanguageContext';

import useAppFonts from '../hooks/useAppFonts';

import {StyleSheet} from 'react-native-unistyles';

import BottomTabNavigation from './BottomTabNaviagtion';

import {
  scale,
  moderateScale,
  fontSize,
  spacing,
} from '../hooks/responsive';

const Drawer = createDrawerNavigator();

const COLORS = {
  header: '#69270F',
  background: '#FBF6EF',
  selected: '#F4DDBF',
  primary: '#71351E',
  text: '#39251B',
  arrow: '#947F70',
  border: '#EDE4D8',
};

const drawerItems = [
  {
    titleKey: 'navigation.home',
    screen: 'Home',
    type: 'tab',
    icon: Home,
  },
  {
    titleKey: 'navigation.aboutUs',
    screen: 'AboutUs',
    type: 'stack',
    icon: Info,
  },
  {
    titleKey: 'navigation.ourVision',
    screen: 'OurVision',
    type: 'stack',
    icon: Target,
  },
  {
    titleKey: 'navigation.associates',
    screen: 'Associates',
    type: 'tab',
    icon: Users,
  },
  {
    titleKey: 'navigation.announcements',
    screen: 'Announcements',
    type: 'tab',
    icon: Megaphone,
  },
  {
    titleKey: 'navigation.events',
    screen: 'Events',
    type: 'tab',
    icon: CalendarDays,
  },
  {
    titleKey: 'navigation.gallery',
    screen: 'Gallery',
    type: 'stack',
    icon: ImageIcon,
  },
  {
    titleKey: 'navigation.articles',
    screen: 'Articles',
    type: 'stack',
    icon: FileText,
  },
  {
    titleKey: 'navigation.contactUs',
    screen: 'ContactUs',
    type: 'stack',
    icon: Phone,
  },
  {
    titleKey: 'navigation.languageSettings',
    screen: 'LanguageSettings',
    type: 'stack',
    icon: Languages,
  },
];

const CustomDrawerContent = ({navigation}) => {
  const insets = useSafeAreaInsets();

  const {t} = useTranslation();

  const fonts = useAppFonts();

  const {language} = useLanguage();

  const [selectedItem, setSelectedItem] = useState('Home');

  const handleNavigation = item => {
    setSelectedItem(item.screen);

    if (item.type === 'tab') {
      navigation.navigate('MainTabs', {
        screen: item.screen,
      });
    } else {
      const parentNavigation = navigation.getParent();

      if (parentNavigation) {
        parentNavigation.navigate(item.screen);
      } else {
        navigation.navigate(item.screen);
      }
    }

    navigation.closeDrawer();
  };

  return (
    <View style={styles.drawerContainer}>
      <ScrollView
        style={styles.drawerScroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}>

        {/* HEADER */}
        <View
          style={[
            styles.header,
            {
              height: moderateScale(112) + insets.top,
              paddingTop: insets.top,
            },
          ]}>

          <Image
            source={require('../assets/images/headerImage.png')}
            style={styles.headerPattern}
            resizeMode="cover"
          />

          <View style={styles.brandLogo}>
            <Image
              source={require('../assets/images/lotus.png')}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          <Text
            style={[
              styles.brandName,
              {fontFamily: fonts.bold},
            ]}>
            Brahmin{' \n'}Samaj
          </Text>
        </View>

        {/* MENU WRAPPER */}
        <View style={styles.menuWrapper}>
          <View style={styles.menuContainer}>
            {drawerItems.map((item, index) => {
              const Icon = item.icon;

              const isSelected = selectedItem === item.screen;

              return (
                <Pressable
                  key={item.screen}
                  onPress={() => handleNavigation(item)}
                  style={({pressed}) => [
                    styles.menuItem,
                    isSelected && styles.selectedMenuItem,
                    pressed && styles.pressedMenuItem,
                  ]}>

                  <View style={styles.menuLeft}>
                    <Icon
                      size={moderateScale(18)}
                      color={COLORS.primary}
                      strokeWidth={1.9}
                    />

                    <Text
                      style={[
                        styles.menuText,
                        {fontFamily: fonts.medium},
                        isSelected && styles.selectedMenuText,
                        isSelected && {fontFamily: fonts.bold},
                      ]}>
                      {t(item.titleKey)}
                    </Text>
                  </View>

                  {index !== 0 && (
                    <ChevronRight
                      size={moderateScale(18)}
                      color={COLORS.arrow}
                      strokeWidth={1.7}
                    />
                  )}
                </Pressable>
              );
            })}

            <View style={styles.separator} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const DrawerNavigation = () => {
  const screenWidth = Dimensions.get('window').width;

  return (
    <Drawer.Navigator
      drawerContent={props => (
        <CustomDrawerContent {...props} />
      )}
      screenOptions={{
        headerShown: false,
        drawerPosition: 'left',
        drawerType: 'front',
        overlayColor: 'rgba(0,0,0,0.45)',
        swipeEdgeWidth: scale(35),

        drawerStyle: {
          width: Math.min(screenWidth * 0.86, scale(380)),
          backgroundColor: COLORS.header,
          borderTopRightRadius: moderateScale(24),
          borderBottomRightRadius: moderateScale(24),
          overflow: 'hidden',
        },
      }}>

      <Drawer.Screen
        name="MainTabs"
        component={BottomTabNavigation}
      />

    </Drawer.Navigator>
  );
};

export default DrawerNavigation;

const styles = StyleSheet.create(() => ({
  drawerContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.header,
  },

  drawerScroll: {
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.header,
  },

  scrollContent: {
    flexGrow: 1,
    paddingTop: 0,
    paddingBottom: 0,
    backgroundColor: COLORS.header,
  },

  header: {
    width: '100%',
    backgroundColor: COLORS.header,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing(2.5),
    gap: spacing(1.8),
    overflow: 'hidden',
  },

  headerPattern: {
    position: 'absolute',
    right: 0,
    top: 30,
    width: moderateScale(155),
    height: '100%',
    opacity: 0.28,
  },

  brandLogo: {
    width: moderateScale(42),
    height: moderateScale(42),
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoImage: {
    width: '100%',
    height: '100%',
  },

  brandName: {
    color: '#FFFFFF',
    fontSize: fontSize(19),
    lineHeight: fontSize(22),
    letterSpacing: 0.3,
  },

  menuWrapper: {
    flex: 1,
    width: '100%',
    backgroundColor: COLORS.background,
    borderTopLeftRadius: moderateScale(25),
    overflow: 'hidden',
  },

  menuContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: spacing(1.8),
    paddingTop: spacing(2.2),
  },

  menuItem: {
    minHeight: moderateScale(42),
    paddingHorizontal: spacing(1.8),
    marginBottom: spacing(0.7),
    borderRadius: moderateScale(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  selectedMenuItem: {
    backgroundColor: COLORS.selected,
  },

  pressedMenuItem: {
    opacity: 0.75,
  },

  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1.8),
  },

  menuText: {
    fontSize: fontSize(15),
    color: COLORS.text,
    letterSpacing: 0.1,
  },

  selectedMenuText: {
    color: COLORS.primary,
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginTop: spacing(1.8),
  },
}));



























// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   Pressable,
//   Image,
//   Dimensions,
//   ScrollView,
// } from 'react-native';

// import {
//   createDrawerNavigator,
// } from '@react-navigation/drawer';

// import {useSafeAreaInsets} from 'react-native-safe-area-context';

// import {
//   Home,
//   Info,
//   Target,
//   Users,
//   Megaphone,
//   CalendarDays,
//   Image as ImageIcon,
//   FileText,
//   Phone,
//   ChevronRight,
//   Languages,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import BottomTabNavigation from './BottomTabNaviagtion';

// import {
//   scale,
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../hooks/responsive';

// const Drawer = createDrawerNavigator();

// // Colors
// const COLORS = {
//   header: '#69270F',
//   background: '#FBF6EF',
//   selected: '#F4DDBF',
//   primary: '#71351E',
//   text: '#39251B',
//   arrow: '#947F70',
//   border: '#EDE4D8',
// };

// // Drawer Menu Items
// const drawerItems = [
//   {
//     title: 'Home',
//     icon: Home,
//     type: 'tab',
//     screen: 'Home',
//   },
//   {
//     title: 'About Us',
//     icon: Info,
//     type: 'stack',
//     screen: 'AboutUs',
//   },
//   {
//     title: 'Our Vision',
//     icon: Target,
//     type: 'stack',
//     screen: 'OurVision',
//   },
//   {
//     title: 'Community Associates',
//     icon: Users,
//     type: 'tab',
//     screen: 'Associates',
//   },
//   {
//     title: 'Announcements',
//     icon: Megaphone,
//     type: 'stack',
//     screen: 'Announcements',
//   },
//   {
//     title: 'Events',
//     icon: CalendarDays,
//     type: 'tab',
//     screen: 'Events',
//   },
//   {
//     title: 'Gallery',
//     icon: ImageIcon,
//     type: 'stack',
//     screen: 'Gallery',
//   },
//   {
//     title: 'Articles',
//     icon: FileText,
//     type: 'stack',
//     screen: 'Articles',
//   },
//   {
//     title: 'Contact Us',
//     icon: Phone,
//     type: 'stack',
//     screen: 'ContactUs',
//   },
//    {
//     title: 'Languages',
//     icon: Languages,
//     type: 'stack',
//     screen: 'LanguageSettings',
//   },
// ];

// // Custom Drawer Content
// const CustomDrawerContent = ({navigation}) => {
//   const insets = useSafeAreaInsets();

//   const [selectedItem, setSelectedItem] = useState('Home');

//   // Navigation Handler
//   const handleNavigation = item => {
//     setSelectedItem(item.title);

//     if (item.type === 'tab') {
//       navigation.navigate('MainTabs', {
//         screen: item.screen,
//       });
//     } else {
//       const parentNavigation = navigation.getParent();

//       if (parentNavigation) {
//         parentNavigation.navigate(item.screen);
//       } else {
//         navigation.navigate(item.screen);
//       }
//     }

//     navigation.closeDrawer();
//   };

//   return (
//     <View style={styles.drawerContainer}>

//       <ScrollView
//         style={styles.drawerScroll}
//         contentContainerStyle={styles.scrollContent}
//         showsVerticalScrollIndicator={false}
//         bounces={false}>

//         {/* HEADER */}
//         <View
//           style={[
//             styles.header,
//             {
//               height: moderateScale(112) + insets.top,
//               paddingTop: insets.top,
//             },
//           ]}>

//           {/* Header Background Pattern */}
//           <Image
//             source={require('../assets/images/headerImage.png')}
//             style={styles.headerPattern}
//             resizeMode="cover"
//           />

//           {/* Lotus Logo */}
//           <View style={styles.brandLogo}>
//             <Image
//               source={require('../assets/images/lotus.png')}
//               style={styles.logoImage}
//               resizeMode="contain"
//             />
//           </View>

//           {/* Brand Name */}
//           <Text style={styles.brandName}>
//             Brahmin{' \n'}Samaj
//           </Text>

//         </View>

//         {/* MENU WRAPPER */}
//         <View style={styles.menuWrapper}>

//           <View style={styles.menuContainer}>

//             {drawerItems.map((item, index) => {
//               const Icon = item.icon;
//               const isSelected = selectedItem === item.title;

//               return (
//                 <Pressable
//                   key={item.title}
//                   onPress={() => handleNavigation(item)}
//                   style={({pressed}) => [
//                     styles.menuItem,
//                     isSelected && styles.selectedMenuItem,
//                     pressed && styles.pressedMenuItem,
//                   ]}>

//                   {/* Left Side */}
//                   <View style={styles.menuLeft}>

//                     <Icon
//                       size={moderateScale(18)}
//                       color={COLORS.primary}
//                       strokeWidth={1.9}
//                     />

//                     <Text
//                       style={[
//                         styles.menuText,
//                         isSelected && styles.selectedMenuText,
//                       ]}>
//                       {item.title}
//                     </Text>

//                   </View>

//                   {/* Right Arrow */}
//                   {index !== 0 && (
//                     <ChevronRight
//                       size={moderateScale(18)}
//                       color={COLORS.arrow}
//                       strokeWidth={1.7}
//                     />
//                   )}

//                 </Pressable>
//               );
//             })}

//             {/* Separator */}
//             <View style={styles.separator} />

//           </View>

//         </View>

//       </ScrollView>

//     </View>
//   );
// };

// // Drawer Navigator
// const DrawerNavigation = () => {
//   const screenWidth = Dimensions.get('window').width;

//   return (
//     <Drawer.Navigator
//       drawerContent={props => (
//         <CustomDrawerContent {...props} />
//       )}
//       screenOptions={{
//         headerShown: false,

//         drawerPosition: 'left',
//         drawerType: 'front',

//         overlayColor: 'rgba(0,0,0,0.45)',

//         swipeEdgeWidth: scale(35),

//         drawerStyle: {
//   width: Math.min(screenWidth * 0.86, scale(380)),

//   backgroundColor: COLORS.header,

//   borderTopRightRadius: moderateScale(24),
//   borderBottomRightRadius: moderateScale(24),

//   overflow: 'hidden',
// },
//       }}>

//       <Drawer.Screen
//         name="MainTabs"
//         component={BottomTabNavigation}
//       />

//     </Drawer.Navigator>
//   );
// };

// // Styles
// const styles = StyleSheet.create(theme => ({

//   // Main Drawer
// drawerContainer: {
//   flex: 1,
//   width: '100%',
//   backgroundColor: COLORS.header,
// },

// drawerScroll: {
//   flex: 1,
//   width: '100%',
//   backgroundColor: COLORS.header,
// },

// scrollContent: {
//   flexGrow: 1,
//   paddingTop: 0,
//   paddingBottom: 0,
//   backgroundColor: COLORS.header,
// },

//   // Header
//   header: {
//     width: '100%',

//     backgroundColor: COLORS.header,

//     flexDirection: 'row',
//     alignItems: 'center',

//     paddingHorizontal: spacing(2.5),
//     gap: spacing(1.8),

//     overflow: 'hidden',
//   },

//   // Header Background Pattern
//   headerPattern: {
//     position: 'absolute',

//     right: 0,
//     top: 30,

//     width: moderateScale(155),
//     height: '100%',

//     opacity: 0.28,
//   },

//   // Logo
//   brandLogo: {
//     width: moderateScale(42),
//     height: moderateScale(42),

//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   logoImage: {
//     width: '100%',
//     height: '100%',
//   },

//   // Brand Name
//   brandName: {
//     color: '#FFFFFF',

//     fontSize: fontSize(19),
//     fontWeight: '800',

//     lineHeight: fontSize(22),
//     letterSpacing: 0.3,
//   },

//   // Menu Wrapper
  
// menuWrapper: {
//   flex: 1,
//   width: '100%',
//   backgroundColor: COLORS.background,

//   borderTopLeftRadius: moderateScale(25),

//   overflow: 'hidden',
// },

//   // Menu Container
//   menuContainer: {
//     flex: 1,
//     width: '100%',

//     // backgroundColor: COLORS.background,

//     paddingHorizontal: spacing(1.8),
//     paddingTop: spacing(2.2),
//   },

//   // Menu Item
//   menuItem: {
//     minHeight: moderateScale(42),

//     paddingHorizontal: spacing(1.8),

//     marginBottom: spacing(0.7),

//     borderRadius: moderateScale(5),

//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   // Selected Menu Item
//   selectedMenuItem: {
//     backgroundColor: COLORS.selected,
//   },

//   // Pressed Menu Item
//   pressedMenuItem: {
//     opacity: 0.75,
//   },

//   // Menu Left
//   menuLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1.8),
//   },

//   // Menu Text
//   menuText: {
//     fontSize: fontSize(15),
//     color: COLORS.text,
//     fontWeight: '500',
//     letterSpacing: 0.1,
//   },

//   // Selected Text
//   selectedMenuText: {
//     color: COLORS.primary,
//     fontWeight: '700',
//   },

//   // Separator
//   separator: {
//     height: 1,
//     backgroundColor: COLORS.border,
//     marginTop: spacing(1.8),
//   },

// }));

// export default DrawerNavigation;


















// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   Pressable,
//   Image,
//   Dimensions,
//   ScrollView,
// } from 'react-native';

// import {
//   createDrawerNavigator,
//   DrawerContentScrollView,
// } from '@react-navigation/drawer';

// import {useSafeAreaInsets} from 'react-native-safe-area-context';

// import {
//   Home,
//   Info,
//   Target,
//   Users,
//   Megaphone,
//   CalendarDays,
//   Image as ImageIcon,
//   FileText,
//   Phone,
//   ChevronRight,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import BottomTabNavigation from './BottomTabNaviagtion';

// import {
//   scale,
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../hooks/responsive';

// const Drawer = createDrawerNavigator();

// // Colors
// const COLORS = {
//   header: '#69270F',
//   background: '#FBF6EF',
//   selected: '#F4DDBF',
//   primary: '#71351E',
//   text: '#39251B',
//   arrow: '#947F70',
//   border: '#EDE4D8',
// };

// // Drawer Menu Items
// const drawerItems = [
//   {
//     title: 'Home',
//     icon: Home,
//     type: 'tab',
//     screen: 'Home',
//   },
//   {
//     title: 'About Us',
//     icon: Info,
//     type: 'stack',
//     screen: 'AboutUs',
//   },
//   {
//     title: 'Our Vision',
//     icon: Target,
//     type: 'stack',
//     screen: 'OurVision',
//   },
//   {
//     title: 'Community Associates',
//     icon: Users,
//     type: 'tab',
//     screen: 'AssociatesScreen',
//   },
//   {
//     title: 'Announcements',
//     icon: Megaphone,
//     type: 'stack',
//     screen: 'Announcements',
//   },
//   {
//     title: 'Events',
//     icon: CalendarDays,
//     type: 'tab',
//     screen: 'Events',
//   },
//   {
//     title: 'Gallery',
//     icon: ImageIcon,
//     type: 'stack',
//     screen: 'Gallery',
//   },
//   {
//     title: 'Articles',
//     icon: FileText,
//     type: 'stack',
//     screen: 'Articles',
//   },
//   {
//     title: 'Contact Us',
//     icon: Phone,
//     type: 'stack',
//     screen: 'ContactUs',
//   },
// ];

// // Custom Drawer Content
// const CustomDrawerContent = ({navigation}) => {
//   const insets = useSafeAreaInsets();

//   const [selectedItem, setSelectedItem] = useState('Home');

//   // Navigation Handler
//   const handleNavigation = item => {
//     setSelectedItem(item.title);

//     if (item.type === 'tab') {
//       navigation.navigate('MainTabs', {
//         screen: item.screen,
//       });
//     } else {
//       const parentNavigation = navigation.getParent();

//       if (parentNavigation) {
//         parentNavigation.navigate(item.screen);
//       } else {
//         navigation.navigate(item.screen);
//       }
//     }

//     navigation.closeDrawer();
//   };

//   return (
//     <View style={styles.drawerContainer}>

//       <ScrollView
//         style={styles.drawerScroll}
//         contentContainerStyle={styles.scrollContent}
//         showsVerticalScrollIndicator={false}
//       >

//         {/* HEADER */}
//         <View
//           style={[
//             styles.header,
//             {
//               height: moderateScale(112) + insets.top,
//               paddingTop: insets.top,
//             },
//           ]}
//         >

//           {/* Header Background Pattern */}
//           <Image
//             source={require('../assets/images/headerImage.png')}
//             style={styles.headerPattern}
//             resizeMode="cover"
//           />

//           {/* Lotus Logo */}
//           <View style={styles.brandLogo}>
//             <Image
//               source={require('../assets/images/lotus.png')}
//               style={styles.logoImage}
//               resizeMode="contain"
//             />
//           </View>

//           {/* Brand Name */}
//           <Text style={styles.brandName}>
//             Brahmin{' \n'}Samaj
//           </Text>

//         </View>

//         {/* MENU */}
//         <View style={styles.menuContainer}>

//           {drawerItems.map((item, index) => {
//             const Icon = item.icon;
//             const isSelected = selectedItem === item.title;

//             return (
//               <Pressable
//                 key={item.title}
//                 onPress={() => handleNavigation(item)}
//                 style={({pressed}) => [
//                   styles.menuItem,
//                   isSelected && styles.selectedMenuItem,
//                   pressed && styles.pressedMenuItem,
//                 ]}
//               >

//                 {/* Left Side */}
//                 <View style={styles.menuLeft}>

//                   <Icon
//                     size={moderateScale(18)}
//                     color={COLORS.primary}
//                     strokeWidth={1.9}
//                   />

//                   <Text
//                     style={[
//                       styles.menuText,
//                       isSelected && styles.selectedMenuText,
//                     ]}
//                   >
//                     {item.title}
//                   </Text>

//                 </View>

//                 {/* Right Arrow */}
//                 {index !== 0 && (
//                   <ChevronRight
//                     size={moderateScale(18)}
//                     color={COLORS.arrow}
//                     strokeWidth={1.7}
//                   />
//                 )}

//               </Pressable>
//             );
//           })}

//           {/* Separator */}
//           <View style={styles.separator} />

//         </View>

//       </ScrollView>

//     </View>
//   );
// };

// // Drawer Navigator
// const DrawerNavigation = () => {
//   const screenWidth = Dimensions.get('window').width;

//   return (
//     <Drawer.Navigator
//       drawerContent={props => (
//         <CustomDrawerContent {...props} />
//       )}
//       screenOptions={{
//         headerShown: false,

//         drawerPosition: 'left',
//         drawerType: 'front',

//         overlayColor: 'rgba(0,0,0,0.45)',

//         swipeEdgeWidth: scale(35),

//         drawerStyle: {
//           width: Math.min(
//             screenWidth * 0.86,
//             scale(380),
//           ),

//           backgroundColor: COLORS.background,

//           borderTopRightRadius: moderateScale(24),
//           borderBottomRightRadius: moderateScale(24),

//           overflow: 'hidden',
//         },
//       }}
//     >

//       <Drawer.Screen
//         name="MainTabs"
//         component={BottomTabNavigation}
//       />

//     </Drawer.Navigator>
//   );
// };

// // Styles
// const styles = StyleSheet.create(theme => ({

//   // Main Drawer Container
//   drawerContainer: {
//     flex: 1,
//     width: '100%',

//     margin: 0,
//     padding: 0,

//     backgroundColor: COLORS.background,
//   },

//   // Drawer Scroll
//   drawerScroll: {
//     flex: 1,
//     width: '100%',

//     margin: 0,
//     padding: 0,
//   },

//   scrollContent: {
//     flexGrow: 1,
//     width: '100%',

//     paddingHorizontal: 0,
//     paddingTop: 0,
//     paddingBottom: 0,

//     margin: 0,
//   },

//   // Header
//   header: {
//     width: '100%',
//     height: moderateScale(112),

//     backgroundColor: COLORS.header,

//     flexDirection: 'row',
//     alignItems: 'center',

//     paddingHorizontal: spacing(2.5),
//     gap: spacing(1.8),

//     margin: 0,

//     overflow: 'hidden',
//   },

//   // Header Pattern
//   headerPattern: {
//     position: 'absolute',

//     right: 0,
//     top: 0,

//     width: moderateScale(155),
//     height: '100%',

//     opacity: 0.28,
//   },

//   // Logo
//   brandLogo: {
//     width: moderateScale(42),
//     height: moderateScale(42),

//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   logoImage: {
//     width: '100%',
//     height: '100%',
//   },

//   // Brand Name
//   brandName: {
//     color: '#FFFFFF',

//     fontSize: fontSize(19),
//     fontWeight: '800',

//     lineHeight: fontSize(22),
//     letterSpacing: 0.3,
//   },

//   // Menu Container
//   menuContainer: {
//     flex: 1,
//     width: '100%',

//     backgroundColor: COLORS.background,

//     borderTopLeftRadius: moderateScale(20),

//     paddingHorizontal: spacing(1.8),
//     paddingTop: spacing(2.2),

//     margin: 0,
//   },

//   // Menu Item
//   menuItem: {
//     minHeight: moderateScale(42),

//     paddingHorizontal: spacing(1.8),

//     marginBottom: spacing(0.7),

//     borderRadius: moderateScale(5),

//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   // Selected Menu Item
//   selectedMenuItem: {
//     backgroundColor: COLORS.selected,
//   },

//   // Pressed Menu Item
//   pressedMenuItem: {
//     opacity: 0.75,
//   },

//   // Menu Left Section
//   menuLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',

//     gap: spacing(1.8),
//   },

//   // Menu Text
//   menuText: {
//     fontSize: fontSize(15),

//     color: COLORS.text,

//     fontWeight: '500',
//     letterSpacing: 0.1,
//   },

//   // Selected Menu Text
//   selectedMenuText: {
//     color: COLORS.primary,
//     fontWeight: '700',
//   },

//   // Separator
//   separator: {
//     height: 1,

//     backgroundColor: COLORS.border,

//     marginTop: spacing(1.8),
//   },

// }));

// export default DrawerNavigation;






















// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   Pressable,
//   Image,
//   Dimensions,
// } from 'react-native';

// import {
//   createDrawerNavigator,
//   DrawerContentScrollView,
// } from '@react-navigation/drawer';

// import {useSafeAreaInsets} from 'react-native-safe-area-context';

// import {
//   Home,
//   Info,
//   Target,
//   Users,
//   Megaphone,
//   CalendarDays,
//   Image as ImageIcon,
//   FileText,
//   Phone,
//   ChevronRight,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import BottomTabNavigation from './BottomTabNaviagtion';

// import {
//   scale,
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../hooks/responsive';

// const Drawer = createDrawerNavigator();

// // Colors based on reference screenshot
// const COLORS = {
//   header: '#69270F',
//   background: '#FBF6EF',
//   selected: '#F4DDBF',
//   primary: '#71351E',
//   text: '#39251B',
//   arrow: '#947F70',
//   border: '#EDE4D8',
// };

// // Drawer menu data
// const drawerItems = [
//   {
//     title: 'Home',
//     icon: Home,
//     type: 'tab',
//     screen: 'Home',
//   },
//   {
//     title: 'About Us',
//     icon: Info,
//     type: 'stack',
//     screen: 'AboutUs',
//   },
//   {
//     title: 'Our Vision',
//     icon: Target,
//     type: 'stack',
//     screen: 'OurVision',
//   },
//   {
//     title: 'Community Associates',
//     icon: Users,
//     type: 'tab',
//     screen: 'AssociatesScreen',
//   },
//   {
//     title: 'Announcements',
//     icon: Megaphone,
//     type: 'stack',
//     screen: 'Announcements',
//   },
//   {
//     title: 'Events',
//     icon: CalendarDays,
//     type: 'tab',
//     screen: 'Events',
//   },
//   {
//     title: 'Gallery',
//     icon: ImageIcon,
//     type: 'stack',
//     screen: 'Gallery',
//   },
//   {
//     title: 'Articles',
//     icon: FileText,
//     type: 'stack',
//     screen: 'Articles',
//   },
//   {
//     title: 'Contact Us',
//     icon: Phone,
//     type: 'stack',
//     screen: 'ContactUs',
//   },
// ];

// // Custom Drawer Content
// const CustomDrawerContent = ({navigation}) => {
//   const insets = useSafeAreaInsets();

//   const [selectedItem, setSelectedItem] = useState('Home');

//   const handleNavigation = item => {
//     setSelectedItem(item.title);

//     if (item.type === 'tab') {
//       navigation.navigate('MainTabs', {
//         screen: item.screen,
//       });
//     } else {
//       navigation.getParent()?.navigate(item.screen);
//     }

//     navigation.closeDrawer();
//   };

//   return (
//     <View style={styles.drawerContainer}>

//       <DrawerContentScrollView
//   style={{flex: 1}}
//   contentContainerStyle={{
//     flexGrow: 1,
//     paddingHorizontal: 0,
//     paddingTop: 0,
//     paddingBottom: 0,
//   }}
//   showsVerticalScrollIndicator={false}>
//         {/* HEADER */}
//         <View
//           style={[
//             styles.header,
//             {
//               paddingTop: insets.top,
//             },
//           ]}>

//           {/* Decorative Background */}
//           <Image
//             source={require('../assets/images/headerImage.png')}
//             style={styles.headerPattern}
//             resizeMode="cover"
//           />

//           {/* Lotus Logo */}
//           <View style={styles.brandLogo}>
//             <Image
//               source={require('../assets/images/lotus.png')}
//               style={styles.logoImage}
//               resizeMode="contain"
//             />
//           </View>

//           {/* Brand Name */}
//           <Text style={styles.brandName}>
//             Brahmin{' \n'}Samaj
//           </Text>

//         </View>

//         {/* MENU */}
//         <View style={styles.menuContainer}>

//           {drawerItems.map((item, index) => {
//             const Icon = item.icon;
//             const isSelected = selectedItem === item.title;

//             return (
//               <Pressable
//                 key={item.title}
//                 onPress={() => handleNavigation(item)}
//                 style={({pressed}) => [
//                   styles.menuItem,
//                   isSelected && styles.selectedMenuItem,
//                   pressed && styles.pressedMenuItem,
//                 ]}>

//                 {/* Left Side */}
//                 <View style={styles.menuLeft}>

//                   <Icon
//                     size={moderateScale(16)}
//                     color={COLORS.primary}
//                     strokeWidth={1.9}
//                   />

//                   <Text
//                     style={[
//                       styles.menuText,
//                       isSelected && styles.selectedMenuText,
//                     ]}>
//                     {item.title}
//                   </Text>

//                 </View>

//                 {/* Right Arrow */}
//                 {index !== 0 && (
//                   <ChevronRight
//                     size={moderateScale(16)}
//                     color={COLORS.arrow}
//                     strokeWidth={1.7}
//                   />
//                 )}

//               </Pressable>
//             );
//           })}

//           {/* Separator */}
//           <View style={styles.separator} />

//         </View>

//       </DrawerContentScrollView>
//     </View>
//   );
// };

// // Drawer Navigator
// const DrawerNavigation = () => {
//   const screenWidth = Dimensions.get('window').width;

//   return (
//     <Drawer.Navigator
//       drawerContent={props => (
//         <CustomDrawerContent {...props} />
//       )}
//       screenOptions={{
//         headerShown: false,

//         drawerPosition: 'left',
//         drawerType: 'front',

//         overlayColor: 'rgba(0,0,0,0.45)',

//         swipeEdgeWidth: scale(35),

//         drawerStyle: {
//           width: Math.min(screenWidth * 0.86, scale(380)),
//           backgroundColor: COLORS.background,

//           borderTopRightRadius: moderateScale(24),
//           borderBottomRightRadius: moderateScale(24),

//           overflow: 'hidden',
//         },
//       }}>

//       <Drawer.Screen
//         name="MainTabs"
//         component={BottomTabNavigation}
//       />

//     </Drawer.Navigator>
//   );
// };


// const styles = StyleSheet.create(theme => ({
//   // Main Drawer Container
//   drawerContainer: {
//     flex: 1,
//     width: '100%',
//     margin: 0,
//     padding: 0,
//     backgroundColor: COLORS.background,
//   },

//   // Drawer Scroll
//   drawerScroll: {
//     flex: 1,
//     width: '100%',
//     margin: 0,
//     padding: 0,
//   },

//   scrollContent: {
//     flexGrow: 1,
//     width: '100%',
//     paddingHorizontal: 0,
//     paddingTop: 0,
//     paddingBottom: 0,
//     margin: 0,
//   },

//   // Header
//   header: {
//     height: moderateScale(112),
//     width: '100%',
//     backgroundColor: COLORS.header,

//     flexDirection: 'row',
//     alignItems: 'center',

//     paddingHorizontal: spacing(2.5),
//     gap: spacing(1.8),

//     margin: 0,
//     overflow: 'hidden',
//   },

//   headerPattern: {
//     position: 'absolute',
//     right: 0,
//     top: 0,

//     width: moderateScale(155),
//     height: '100%',

//     opacity: 0.28,
//   },

//   brandLogo: {
//     width: moderateScale(42),
//     height: moderateScale(42),

//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   logoImage: {
//     width: '100%',
//     height: '100%',
//   },

//   brandName: {
//     color: '#FFFFFF',
//     fontSize: fontSize(19),
//     fontWeight: '800',
//     lineHeight: fontSize(22),
//     letterSpacing: 0.3,
//   },

//   // Menu
//   menuContainer: {
//     flex: 1,
//     width: '100%',

//     backgroundColor: COLORS.background,

//     borderTopLeftRadius: moderateScale(20),

//     paddingHorizontal: spacing(1.8),
//     paddingTop: spacing(2.2),

//     margin: 0,
//   },

//   menuItem: {
//     minHeight: moderateScale(42),

//     paddingHorizontal: spacing(1.8),
//     marginBottom: spacing(0.7),

//     borderRadius: moderateScale(5),

//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   selectedMenuItem: {
//     backgroundColor: COLORS.selected,
//   },

//   pressedMenuItem: {
//     opacity: 0.75,
//   },

//   menuLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1.8),
//   },

//   menuText: {
//     fontSize: fontSize(15),
//     color: COLORS.text,
//     fontWeight: '500',
//     letterSpacing: 0.1,
//   },

//   selectedMenuText: {
//     color: COLORS.primary,
//     fontWeight: '700',
//   },

//   // Divider
//   separator: {
//     height: 1,
//     backgroundColor: COLORS.border,
//     marginTop: spacing(1.8),
//   },
// }));






















// const styles = StyleSheet.create(theme => ({
//   // Main Drawer Container
//   drawerContainer: {
//     flex: 1,
//     width: '100%',
//     margin: 0,
//     padding: 0,
//     backgroundColor: COLORS.background,
//   },

//   // Drawer Scroll
//   drawerScroll: {
//     flex: 1,
//     width: '100%',
//     margin: 0,
//     padding: 0,
//   },

//   scrollContent: {
//     flexGrow: 1,
//     width: '100%',
//     paddingHorizontal: 0,
//     paddingTop: 0,
//     paddingBottom: 0,
//     margin: 0,
//   },

//   // Header
//   header: {
//     height: moderateScale(100),
//     width: '100%',

//     backgroundColor: COLORS.header,

//     flexDirection: 'row',
//     alignItems: 'center',

//     paddingHorizontal: spacing(2.5),
//     gap: spacing(1.5),

//     margin: 0,

//     overflow: 'hidden',
//   },

//   headerPattern: {
//     position: 'absolute',
//     right: 0,
//     top: 0,

//     width: moderateScale(140),
//     height: '100%',

//     opacity: 0.28,
//   },

//   brandLogo: {
//     width: moderateScale(34),
//     height: moderateScale(34),

//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   logoImage: {
//     width: '100%',
//     height: '100%',
//   },

//   brandName: {
//     color: '#FFFFFF',
//     fontSize: fontSize(17),
//     fontWeight: '800',
//     lineHeight: fontSize(19),
//   },

//   // Menu
//   menuContainer: {
//     flex: 1,
//     width: '100%',

//     backgroundColor: COLORS.background,

//     borderTopLeftRadius: moderateScale(20),

//     paddingHorizontal: spacing(1.8),
//     paddingTop: spacing(2),

//     margin: 0,
//   },

//   menuItem: {
//     minHeight: moderateScale(36),

//     paddingHorizontal: spacing(1.5),
//     marginBottom: spacing(0.55),

//     borderRadius: moderateScale(3),

//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   selectedMenuItem: {
//     backgroundColor: COLORS.selected,
//   },

//   pressedMenuItem: {
//     opacity: 0.75,
//   },

//   menuLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1.5),
//   },

//   menuText: {
//     fontSize: fontSize(13.5),
//     color: COLORS.text,
//     fontWeight: '500',
//   },

//   selectedMenuText: {
//     color: COLORS.primary,
//     fontWeight: '700',
//   },

//   // Divider
//   separator: {
//     height: 1,
//     backgroundColor: COLORS.border,
//     marginTop: spacing(1.5),
//   },
// }));

// export default DrawerNavigation;
























// // Styles
// const styles = StyleSheet.create(theme => ({

//   drawerContainer: {
//     flex: 1,
//     // backgroundColor: COLORS.background,
//     backgroundColor:'blue'
//   },

//   drawerScroll: {
//     flex: 1,
//   },

//   scrollContent: {
//     flexGrow: 1,
//     paddingTop: 0,
//     paddingBottom: 0,
//   },

//   // Header
//   header: {
//   height: moderateScale(100),
//   width: '100%',

//   backgroundColor: COLORS.header,

//   flexDirection: 'row',
//   alignItems: 'center',

//   paddingHorizontal: spacing(2.5),
//   gap: spacing(1.5),

//   overflow: 'hidden',
// },




//   // header: {
//   //   height: moderateScale(100),
//   //   width:'100%',

//   //   backgroundColor: COLORS.header,

//   //   flexDirection: 'row',
//   //   alignItems: 'center',

//   //   paddingHorizontal: spacing(2.5),

//   //   gap: spacing(1.5),

//   //   overflow: 'hidden',
//   // },

//   headerPattern: {
//     position: 'absolute',
//     right: 0,
//     top: 0,

//     width: moderateScale(140),
//     height: '100%',

//     opacity: 0.28,
//   },

//   brandLogo: {
//     width: moderateScale(34),
//     height: moderateScale(34),

//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   logoImage: {
//     width: '100%',
//     height: '100%',
//   },

//   brandName: {
//     color: '#FFFFFF',

//     fontSize: fontSize(17),
//     fontWeight: '800',

//     lineHeight: fontSize(19),
//   },

//   // Menu
//   menuContainer: {
//     flex: 1,

//     // backgroundColor: COLORS.background,
//     backgroundColor:'pink',

//     borderTopLeftRadius: moderateScale(20),

//     paddingHorizontal: spacing(1.8),
//     paddingTop: spacing(2),

//     marginTop: 0,
//   },

//   menuItem: {
//     minHeight: moderateScale(36),

//     paddingHorizontal: spacing(1.5),

//     marginBottom: spacing(0.55),

//     borderRadius: moderateScale(3),

//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   selectedMenuItem: {
//     backgroundColor: COLORS.selected,
//   },

//   pressedMenuItem: {
//     opacity: 0.75,
//   },

//   menuLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',

//     gap: spacing(1.5),
//   },

//   menuText: {
//     fontSize: fontSize(13.5),

//     color: COLORS.text,

//     fontWeight: '500',
//   },

//   selectedMenuText: {
//     color: COLORS.primary,
//     fontWeight: '700',
//   },

//   // Divider
//   separator: {
//     height: 1,

//     backgroundColor: COLORS.border,

//     marginTop: spacing(1.5),
//   },

// }));

// export default DrawerNavigation;













// import React, { useState } from 'react';

// import {
//   View,
//   Text,
//   Pressable,
//     Image,

  
// } from 'react-native';

// import {
//   createDrawerNavigator,
//   DrawerContentScrollView,
// } from '@react-navigation/drawer';

// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import {
  
//   Home,
//   Info,
//   Target,
//   Users,
//   Megaphone,
//   CalendarDays,
//    Image as ImageIcon,
//   FileText,
//   Phone,
//   ChevronRight,
// } from 'lucide-react-native';

// import { StyleSheet } from 'react-native-unistyles';

// import BottomTabNavigation from './BottomTabNaviagtion';

// import {
//   scale,
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../hooks/responsive';

// const Drawer = createDrawerNavigator();

// // Drawer menu data
// const drawerItems = [
//   {
//     title: 'Home',
//     icon: Home,
//     type: 'tab',
//     screen: 'Home',
//   },
//   {
//     title: 'About Us',
//     icon: Info,
//     type: 'stack',
//     screen: 'AboutUs',
//   },
//   {
//     title: 'Our Vision',
//     icon: Target,
//     type: 'stack',
//     screen: 'OurVision',
//   },
//   {
//     title: 'Community Associates',
//     icon: Users,
//     type: 'tab',
//     screen: 'AssociatesScreen',
//   },
//   {
//     title: 'Announcements',
//     icon: Megaphone,
//     type: 'stack',
//     screen: 'Announcements',
//   },
//   {
//     title: 'Events',
//     icon: CalendarDays,
//     type: 'tab',
//     screen: 'Events',
//   },
//   {
//     title: 'Gallery',
//     icon: ImageIcon,
//     type: 'stack',
//     screen: 'Gallery',
//   },
//   {
//     title: 'Articles',
//     icon: FileText,
//     type: 'stack',
//     screen: 'Articles',
//   },
//   {
//     title: 'Contact Us',
//     icon: Phone,
//     type: 'stack',
//     screen: 'ContactUs',
//   },
// ];

// // Custom Drawer Content
// const CustomDrawerContent = ({ navigation }) => {
//   const insets = useSafeAreaInsets();

//   const [selectedItem, setSelectedItem] = useState('Home');

//   const handleNavigation = item => {
//     setSelectedItem(item.title);

//     if (item.type === 'tab') {
//       navigation.navigate('MainTabs', {
//         screen: item.screen,
//       });
//     } else {
//       navigation.getParent()?.navigate(item.screen);
//     }

//     navigation.closeDrawer();
//   };

//   return (
//     <View style={styles.drawerContainer}>
//       <DrawerContentScrollView
//         contentContainerStyle={styles.scrollContent}
//         showsVerticalScrollIndicator={false}>

//         {/* Drawer Header */}
//         <View
//           style={[
//             styles.header,
//             { paddingTop: insets.top + spacing(2) },
//           ]}>

//           <View style={styles.brandLogo}>
//             <Image
//               source={require('../assets/images/lotus.png')}
//               style={styles.logoImage}
//               resizeMode="contain"
//             />
//           </View>
//           <Text style={styles.brandName}>
//             Brahmin{' \n'}Samaj
//           </Text>
//           <View>
//             <Image
//               source={require('../assets/images/headerImage.png')}
//               style={styles.logoImage}
//               resizeMode="contain"
//             />
//           </View>

//         </View>

//         {/* Drawer Menu */}
//         <View style={styles.menuContainer}>
//           {drawerItems.map((item, index) => {
//             const Icon = item.icon;
//             const isSelected = selectedItem === item.title;

//             return (
//               <Pressable
//                 key={item.title}
//                 onPress={() => handleNavigation(item)}
//                 style={[
//                   styles.menuItem,
//                   isSelected && styles.selectedMenuItem,
//                 ]}>

//                 <View style={styles.menuLeft}>
//                   <Icon
//                     size={moderateScale(17)}
//                     color={styles.iconColor.color}
//                     strokeWidth={1.8}
//                   />

//                   <Text
//                     style={[
//                       styles.menuText,
//                       isSelected && styles.selectedMenuText,
//                     ]}>
//                     {item.title}
//                   </Text>
//                 </View>

//                 {index !== 0 && (
//                   <ChevronRight
//                     size={moderateScale(17)}
//                     color={styles.arrowColor.color}
//                     strokeWidth={1.7}
//                   />
//                 )}

//               </Pressable>
//             );
//           })}

//           <View style={styles.separator} />
//         </View>

//       </DrawerContentScrollView>
//     </View>
//   );
// };

// // Drawer Navigator
// const DrawerNavigation = () => {
//   return (
//     <Drawer.Navigator
//       drawerContent={props => (
//         <CustomDrawerContent {...props} />
//       )}
//       screenOptions={{
//         headerShown: false,
//         drawerPosition: 'left',
//         drawerType: 'front',
//         overlayColor: 'rgba(0,0,0,0.45)',
//         swipeEdgeWidth: scale(35),

//         drawerStyle: {
//           width: Math.min(scale(320), 380),
//           borderTopRightRadius: moderateScale(24),
//           borderBottomRightRadius: moderateScale(24),
//           overflow: 'hidden',
//         },
//       }}>

//       <Drawer.Screen
//         name="MainTabs"
//         component={BottomTabNavigation}
//       />

//     </Drawer.Navigator>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   drawerContainer: {
//     flex: 1,
//     backgroundColor: theme.colors.secondary,
//   },

//   scrollContent: {
//     flexGrow: 1,
//   },

//   header: {
//     minHeight: moderateScale(112),
//     backgroundColor: theme.colors.primary,
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: spacing(2),
//     paddingBottom: spacing(2),
//     gap: spacing(2),
//   },

//   brandLogo: {
   
//     width: moderateScale(50),
//     height: moderateScale(50),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   logoImage: {
//     width: '100%',
//     height: '100%',
   
//   },

//   brandName: {
//     color: theme.colors.secondary,
//     fontSize: fontSize(28),
//     fontWeight: '800',
//     lineHeight: fontSize(30),
//   },

//   menuContainer: {
//     paddingHorizontal: spacing(2),
//     paddingTop: spacing(1.5),
//   },

//   menuItem: {
//     minHeight: moderateScale(43),
//     paddingHorizontal: spacing(1.5),
//     marginBottom: spacing(0.5),
//     borderRadius: moderateScale(3),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   selectedMenuItem: {
//     backgroundColor: theme.colors.isFocused,
//   },

//   menuLeft: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1.5),
//   },

//   menuText: {
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//     fontWeight: '500',
//   },

//   selectedMenuText: {
//     color: theme.colors.primary,
//     fontWeight: '700',
//   },

//   iconColor: {
//     color: theme.colors.primary,
//   },

//   arrowColor: {
//     color: theme.colors.text,
//   },

//   separator: {
//     height: 1,
//     backgroundColor: theme.colors.border,
//     marginTop: spacing(1.5),
//   },
// }));

// export default DrawerNavigation;