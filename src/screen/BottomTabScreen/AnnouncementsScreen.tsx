
import React from 'react';

import {
  View,
  Text,
  FlatList,
  StatusBar,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  Megaphone,
  Bell,
  FileText,
} from 'lucide-react-native';

import AppHeader from '../../components/common/AppHeader';
import AnnouncementCard from '../../components/cards/AnnouncementCard';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

// Demo Announcements Data
const announcementsData = [
  {
    id: '1',
    title: 'Annual General Meeting',
    date: '28 Dec 2026',
    city: 'Jaipur',
    description:
      'The annual general meeting of Brahmin Samaj will be held at Jaipur.',
    icon: Megaphone,
    important: true,
  },
  {
    id: '2',
    title: 'Community Gathering',
    date: '20 Dec 2026',
    city: 'Delhi',
    description:
      'Join us for an evening of fellowship and cultural activities.',
    icon: Bell,
    important: false,
  },
  {
    id: '3',
    title: 'Scholarship Applications',
    date: '05 Jan 2027',
    description:
      'Eligible students can apply for the annual education scholarship.',
    icon: FileText,
    important: false,
  },
  {
    id: '4',
    title: 'Volunteer Orientation',
    date: '18 Jan 2027',
    description:
      'Meet the team and learn how to support our community programs.',
    icon: Bell,
    important: false,
  },
  {
    id: '5',
    title: 'Spring Cultural Festival',
    date: '14 Mar 2027',
    description:
      'Celebrate local traditions with music, food, and family activities.',
    icon: FileText,
    important: false,
  },
];

const AnnouncementsScreen = ({navigation}) => {

  // Navigate to Announcement Details
  const handleAnnouncementPress = item => {
    navigation.navigate('AnnouncementDetails', {
      announcement: item,
    });
  };

  // Announcement List Item
  const renderAnnouncement = ({item}) => {
    return (
      <AnnouncementCard
        title={item.title}
        date={item.date}
        description={item.description}
        icon={item.icon}
        important={item.important}
        onPress={() => handleAnnouncementPress(item)}
      />
    );
  };

  return (
    <View style={styles.container}>

      <StatusBar
        backgroundColor={styles.container.backgroundColor}
        barStyle="dark-content"
      />

      {/* Common Header */}
      <AppHeader navigation={navigation} />

      {/* Announcements List */}
      <FlatList
        data={announcementsData}
        renderItem={renderAnnouncement}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}

        ListEmptyComponent={
          <View style={styles.emptyContainer}>

            <Bell
              size={moderateScale(42)}
              color={styles.emptyIcon.color}
            />

            <Text style={styles.emptyTitle}>
              No Announcements Found
            </Text>

            <Text style={styles.emptyDescription}>
              There are currently no announcements available.
            </Text>

          </View>
        }
      />

    </View>
  );
};

// Styles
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

  // Empty State
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(70),
  },

  emptyIcon: {
    color: theme.colors.primary,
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

export default AnnouncementsScreen;





// import React from 'react';

// import {
//   View,
//   Text,
//   FlatList,
//   StatusBar,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   Megaphone,
//   Bell,
//   FileText,
// } from 'lucide-react-native';

// import AppHeader from '../../components/common/AppHeader';

// import AnnouncementCard from '../../components/cards/AnnouncementCard';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// // Demo Announcements Data
// const announcementsData = [
//   {
//   id: '1',
//   title: 'Annual General Meeting',
//   date: '28 Dec 2026',
//   city: 'Jaipur',
//   description:
//     'The annual general meeting of Brahmin Samaj will be held at Jaipur.',
//   icon: Megaphone,
//   important: true,
// },
//   {
//     id: '2',
//     title: 'Community Gathering',
//     date: '20 Dec 2026',
//     city: 'Delhi',
//     description:
//       'Join us for an evening of fellowship and cultural activities.',
//     icon: Bell,
//     important: false,
//   },
//   {
//     id: '3',
//     title: 'Scholarship Applications',
//     date: '05 Jan 2027',
//     description:
//       'Eligible students can apply for the annual education scholarship.',
//     icon: FileText,
//     important: false,
//   },
//   {
//     id: '4',
//     title: 'Volunteer Orientation',
//     date: '18 Jan 2027',
//     description:
//       'Meet the team and learn how to support our community programs.',
//     icon: Bell,
//     important: false,
//   },
//   {
//     id: '5',
//     title: 'Spring Cultural Festival',
//     date: '14 Mar 2027',
//     description:
//       'Celebrate local traditions with music, food, and family activities.',
//     icon: FileText,
//     important: false,
//   },
// ];

// const AnnouncementsScreen = ({navigation}) => {

//   // Navigate to Announcement Details
//   const handleAnnouncementPress = item => {
//     navigation.navigate('AnnouncementDetails', {
//       announcement: item,
//     });
//   };

//   // Announcement List Item
//   const renderAnnouncement = ({item}) => {
//     return (
//       <AnnouncementCard
//         title={item.title}
//         date={item.date}
//         description={item.description}
//         icon={item.icon}
//         important={item.important}
//         onPress={() => handleAnnouncementPress(item)}
//       />
//     );
//   };

//   return (
//     <View style={styles.container}>

//       <StatusBar
//         backgroundColor={styles.container.backgroundColor}
//         barStyle="dark-content"
//       />

//       {/* Common Header */}
//       <AppHeader navigation={navigation} />

//       {/* Announcements List */}
//       <FlatList
//         data={announcementsData}
//         renderItem={renderAnnouncement}
//         keyExtractor={item => item.id}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}

//         ListEmptyComponent={
//           <View style={styles.emptyContainer}>

//             <Bell
//               size={moderateScale(42)}
//               color={styles.emptyIcon.color}
//             />

//             <Text style={styles.emptyTitle}>
//               No Announcements Found
//             </Text>

//             <Text style={styles.emptyDescription}>
//               There are currently no announcements available.
//             </Text>

//           </View>
//         }
//       />

//     </View>
//   );
// };

// // Styles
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

//   // Empty State
//   emptyContainer: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: moderateScale(70),
//   },

//   emptyIcon: {
//     color: theme.colors.primary,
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

// export default AnnouncementsScreen;
