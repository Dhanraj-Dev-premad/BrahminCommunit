
import React from 'react';

import {
  View,
  Text,
  FlatList,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  Megaphone,
  Bell,
  FileText,
} from 'lucide-react-native';

import ScreenHeader from '../../components/common/ScreenHeader';
import AnnouncementCard from '../../components/cards/AnnouncementCard';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

// Icon mapping
const announcementIcons = {
  megaphone: Megaphone,
  bell: Bell,
  file: FileText,
};

// Notifications Data
const notificationsData = [
  {
    id: '1',
    title: 'Annual General Meeting',
    date: '28 Dec 2026',
    city: 'Jaipur',
    description:
      'The annual general meeting of Brahmin Samaj will be held at Jaipur.',
    iconName: 'megaphone',
    important: true,
  },
  {
    id: '2',
    title: 'Community Gathering',
    date: '20 Dec 2026',
    city: 'Delhi',
    description:
      'Join us for an evening of fellowship and cultural activities.',
    iconName: 'bell',
    important: false,
  },
  {
    id: '3',
    title: 'Scholarship Applications',
    date: '05 Jan 2027',
    city: 'Jaipur',
    description:
      'Eligible students can apply for the annual education scholarship.',
    iconName: 'file',
    important: false,
  },
  {
    id: '4',
    title: 'Volunteer Orientation',
    date: '18 Jan 2027',
    city: 'Udaipur',
    description:
      'Meet the team and learn how to support our community programs.',
    iconName: 'bell',
    important: false,
  },
  {
    id: '5',
    title: 'Spring Cultural Festival',
    date: '14 Mar 2027',
    city: 'Jodhpur',
    description:
      'Celebrate local traditions with music, food, and family activities.',
    iconName: 'file',
    important: false,
  },
];

const NotificationsScreen = ({navigation}) => {

  // Navigate to Announcement Details
  const handleNotificationPress = item => {
    navigation.navigate('AnnouncementDetails', {
      announcement: item,
    });
  };

  // Render Notification Card
  const renderNotification = ({item}) => {
    const Icon = announcementIcons[item.iconName] || Bell;

    return (
      <AnnouncementCard
        title={item.title}
        date={item.date}
        description={item.description}
        icon={Icon}
        important={item.important}
        onPress={() => handleNotificationPress(item)}
      />
    );
  };

  return (
    <View style={styles.container}>

      {/* Reusable Header */}
      <ScreenHeader
        title="Notifications"
        navigation={navigation}
      />

      {/* Notifications List */}
      <FlatList
        data={notificationsData}
        renderItem={renderNotification}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}

        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Bell
              size={moderateScale(42)}
              color="#A66B32"
            />

            <Text style={styles.emptyTitle}>
              No Notifications
            </Text>

            <Text style={styles.emptyDescription}>
              You don't have any notifications right now.
            </Text>
          </View>
        }
      />

    </View>
  );
};

export default NotificationsScreen;

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  listContent: {
    paddingHorizontal: spacing(2),
    paddingTop: spacing(2),
    paddingBottom: spacing(3),
    flexGrow: 1,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(70),
  },

  emptyTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(17),
    color: theme.colors.primary,
    marginTop: spacing(1.8),
  },

  emptyDescription: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(13),
    color: theme.colors.text,
    marginTop: spacing(0.8),
    textAlign: 'center',
  },
}));



















// import React from 'react';

// import {
//   View,
//   Text,
//   FlatList,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   Megaphone,
//   Bell,
//   FileText,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';
// import AnnouncementCard from '../../components/cards/AnnouncementCard';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// // Icon mapping
// const announcementIcons = {
//   megaphone: Megaphone,
//   bell: Bell,
//   file: FileText,
// };

// // Notifications Data
// const notificationsData = [
//   {
//     id: '1',
//     title: 'Annual General Meeting',
//     date: '28 Dec 2026',
//     city: 'Jaipur',
//     description:
//       'The annual general meeting of Brahmin Samaj will be held at Jaipur.',
//     iconName: 'megaphone',
//     important: true,
//   },
//   {
//     id: '2',
//     title: 'Community Gathering',
//     date: '20 Dec 2026',
//     city: 'Delhi',
//     description:
//       'Join us for an evening of fellowship and cultural activities.',
//     iconName: 'bell',
//     important: false,
//   },
//   {
//     id: '3',
//     title: 'Scholarship Applications',
//     date: '05 Jan 2027',
//     city: 'Jaipur',
//     description:
//       'Eligible students can apply for the annual education scholarship.',
//     iconName: 'file',
//     important: false,
//   },
//   {
//     id: '4',
//     title: 'Volunteer Orientation',
//     date: '18 Jan 2027',
//     city: 'Udaipur',
//     description:
//       'Meet the team and learn how to support our community programs.',
//     iconName: 'bell',
//     important: false,
//   },
//   {
//     id: '5',
//     title: 'Spring Cultural Festival',
//     date: '14 Mar 2027',
//     city: 'Jodhpur',
//     description:
//       'Celebrate local traditions with music, food, and family activities.',
//     iconName: 'file',
//     important: false,
//   },
// ];

// const NotificationsScreen = ({navigation}) => {

//   // Navigate to Announcement Details
//   const handleNotificationPress = item => {
//     navigation.navigate('AnnouncementDetails', {
//       announcement: item,
//     });
//   };

//   // Render Notification Card
//   const renderNotification = ({item}) => {
//     const Icon = announcementIcons[item.iconName] || Bell;

//     return (
//       <AnnouncementCard
//         title={item.title}
//         date={item.date}
//         description={item.description}
//         icon={Icon}
//         important={item.important}
//         onPress={() => handleNotificationPress(item)}
//       />
//     );
//   };

//   return (
//     <View style={styles.container}>

//       {/* Reusable Header */}
//       <ScreenHeader
//         title="Notifications"
//         navigation={navigation}
//       />

//       {/* Notifications List */}
//       <FlatList
//         data={notificationsData}
//         renderItem={renderNotification}
//         keyExtractor={item => item.id}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}

//         ListEmptyComponent={
//           <View style={styles.emptyContainer}>
//             <Bell
//               size={moderateScale(42)}
//               color="#A66B32"
//             />

//             <Text style={styles.emptyTitle}>
//               No Notifications
//             </Text>

//             <Text style={styles.emptyDescription}>
//               You don't have any notifications right now.
//             </Text>
//           </View>
//         }
//       />

//     </View>
//   );
// };

// export default NotificationsScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   listContent: {
//     paddingHorizontal: spacing(2),
//     paddingTop: spacing(2),
//     paddingBottom: spacing(3),
//     flexGrow: 1,
//   },

//   emptyContainer: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: moderateScale(70),
//   },

//   emptyTitle: {
//     fontSize: fontSize(17),
//     fontWeight: '700',
//     color: theme.colors.primary,
//     marginTop: spacing(1.8),
//   },

//   emptyDescription: {
//     fontSize: fontSize(13),
//     color: theme.colors.text,
//     marginTop: spacing(0.8),
//     textAlign: 'center',
//   },
// }));
