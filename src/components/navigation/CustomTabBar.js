
import React from 'react';

import {
  View,
  Text,
  Pressable,
} from 'react-native';

import {
  Home,
  Users,
  CalendarDays,
  FileText,
} from 'lucide-react-native';

import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

// ========================================
// TAB ICONS
// ========================================

const tabIcons = {
  Home,
  Associates: Users,
  Events: CalendarDays,
  Announcements: FileText,
};

// ========================================
// CUSTOM TAB BAR
// ========================================

const CustomTabBar = ({state, descriptors, navigation}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: Math.max(
            insets.bottom,
            spacing(1),
          ),
        },
      ]}>

      {state.routes.map((route, index) => {
        const isFocused = state.index === index;

        const Icon = tabIcons[route.name];

        const label =
          descriptors[route.key].options.tabBarLabel ??
          descriptors[route.key].options.title ??
          route.name;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            accessibilityRole="tab"
            accessibilityState={{selected: isFocused}}
            style={[
              styles.tabItem,
              isFocused && styles.activeTab,
            ]}>

            {/* TAB ICON */}

            {Icon && (
              <Icon
                size={moderateScale(19)}
                color={
                  isFocused
                    ? styles.activeIcon.color
                    : styles.tabIcon.color
                }
                strokeWidth={isFocused ? 2.2 : 1.7}
              />
            )}

            {/* TAB LABEL */}

            <Text
              style={[
                styles.tabLabel,
                isFocused && styles.activeLabel,
              ]}>
              {label}
            </Text>

          </Pressable>
        );
      })}

    </View>
  );
};

export default CustomTabBar;

// ========================================
// STYLES
// ========================================

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: theme.colors.primary,
    paddingTop: spacing(1),
    paddingHorizontal: spacing(1),
    marginBottom:6
  },

  tabItem: {
    flex: 1,
    minHeight: moderateScale(48),
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing(0.5),
    borderRadius: moderateScale(3),
    marginHorizontal: spacing(0.3),
  },

  activeTab: {
    backgroundColor: theme.colors.isFocused,
  },

  tabIcon: {
    color: theme.colors.secondary,
  },

  activeIcon: {
    color: theme.colors.primary,
  },

  tabLabel: {
    fontFamily: theme.typography.fontFamily.medium,
    fontSize: fontSize(12),
    color: theme.colors.secondary,
  },

  activeLabel: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
  },
}));














// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {
//   Home,
//   Users,
//   CalendarDays,
//   FileText,
// } from 'lucide-react-native';

// import {useSafeAreaInsets} from 'react-native-safe-area-context';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const tabIcons = {
//   Home,
//   Associates: Users,
//   Events: CalendarDays,
//   Announcements: FileText,
// };

// const CustomTabBar = ({state, descriptors, navigation}) => {
//   const insets = useSafeAreaInsets();

//   return (
//     <View
//       style={[
//         styles.container,
//         {paddingBottom: Math.max(insets.bottom, spacing(1))},
//       ]}>

//       {state.routes.map((route, index) => {
//         const isFocused = state.index === index;

//         const Icon = tabIcons[route.name];

//         const label =
//           descriptors[route.key].options.tabBarLabel ??
//           descriptors[route.key].options.title ??
//           route.name;

//         const onPress = () => {
//           const event = navigation.emit({
//             type: 'tabPress',
//             target: route.key,
//             canPreventDefault: true,
//           });

//           if (!isFocused && !event.defaultPrevented) {
//             navigation.navigate(route.name);
//           }
//         };

//         return (
//           <Pressable
//             key={route.key}
//             onPress={onPress}
//             accessibilityRole="tab"
//             accessibilityState={{selected: isFocused}}
//             style={[
//               styles.tabItem,
//               isFocused && styles.activeTab,
//             ]}>

//             {Icon && (
//               <Icon
//                 size={moderateScale(19)}
//                 color={styles.tabIcon.color}
//                 strokeWidth={isFocused ? 2.2 : 1.7}
//               />
//             )}

//             <Text
//               style={[
//                 styles.tabLabel,
//                 isFocused && styles.activeLabel,
//               ]}>
//               {label}
//             </Text>

//           </Pressable>
//         );
//       })}

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-around',
//     backgroundColor: theme.colors.primary,
//     paddingTop: spacing(1),
//     paddingHorizontal: spacing(1),
//   },

//   tabItem: {
//     flex: 1,
//     minHeight: moderateScale(48),
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: spacing(0.5),
//     borderRadius: moderateScale(3),
//     marginHorizontal: spacing(0.3),
//   },

//   activeTab: {
//     backgroundColor: theme.colors.isFocused,
//   },

//   tabIcon: {
//     color: theme.colors.secondary,
//   },
//   activeIcon:{
//      color: theme.colors.primary,
//   },

//   tabLabel: {
//     fontFamily: theme.typography.fontFamily.medium,
//     fontSize: fontSize(10),
//     color: theme.colors.secondary,
//   },

//   activeLabel: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//   },
// }));

// export default CustomTabBar;
















// import React from 'react';

// import {
//   View,
//   Text,
//   Pressable,
// } from 'react-native';

// import {
//   Home,
//   Users,
//   CalendarDays,
//   FileText,
// } from 'lucide-react-native';

// import {useSafeAreaInsets} from 'react-native-safe-area-context';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const tabIcons = {
//   Home,
//   Associates: Users,
//   Events: CalendarDays,
//   Announcements: FileText,
// };

// const CustomTabBar = ({state, descriptors, navigation}) => {
//   const insets = useSafeAreaInsets();

//   return (
//     <View
//       style={[
//         styles.container,
//         {paddingBottom: Math.max(insets.bottom, spacing(1))},
//       ]}>

//       {state.routes.map((route, index) => {
//         const isFocused = state.index === index;

//         const Icon = tabIcons[route.name];

//         const label =
//           descriptors[route.key].options.tabBarLabel ??
//           descriptors[route.key].options.title ??
//           route.name;

//         const onPress = () => {
//           const event = navigation.emit({
//             type: 'tabPress',
//             target: route.key,
//             canPreventDefault: true,
//           });

//           if (!isFocused && !event.defaultPrevented) {
//             navigation.navigate(route.name);
//           }
//         };

//         return (
//           <Pressable
//             key={route.key}
//             onPress={onPress}
//             accessibilityRole="tab"
//             accessibilityState={{selected: isFocused}}
//             style={[
//               styles.tabItem,
//               isFocused && styles.activeTab,
//             ]}>

//             {Icon && (
//               <Icon
//                 size={moderateScale(19)}
//                 color={styles.tabIcon.color}
//                 strokeWidth={isFocused ? 2.2 : 1.7}
//               />
//             )}

//             <Text
//               style={[
//                 styles.tabLabel,
//                 isFocused && styles.activeLabel,
//               ]}>
//               {label}
//             </Text>

//           </Pressable>
//         );
//       })}

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-around',
//     backgroundColor: theme.colors.primary,
//     paddingTop: spacing(1),
//     paddingHorizontal: spacing(1),
//   },

//   tabItem: {
//     flex: 1,
//     minHeight: moderateScale(48),
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: spacing(0.5),
//     borderRadius: moderateScale(3),
//     marginHorizontal: spacing(0.3),
//   },

//   activeTab: {
//     backgroundColor: theme.colors.isFocused,
//   },

//   tabIcon: {
//     color: theme.colors.secondary,
//   },

//   tabLabel: {
//     fontSize: fontSize(10),
//     color: theme.colors.secondary,
//     fontWeight: '500',
//   },

//   activeLabel: {
//     color: theme.colors.primary,
//     fontWeight: '700',
//   },
// }));

// export default CustomTabBar;