
import React, {useCallback, useEffect, useState} from 'react';

import {
  View,
  Text,
  FlatList,
  StatusBar,
  ActivityIndicator,
  Pressable,
  RefreshControl,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {StyleSheet} from 'react-native-unistyles';

import {
  Megaphone,
  Bell,
} from 'lucide-react-native';

import AppHeader from '../../components/common/AppHeader';
import AnnouncementCard from '../../components/cards/AnnouncementCard';

import {getAnnouncements} from '../../api/services/announcementService';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const AnnouncementsScreen = ({navigation}) => {
  const {t} = useTranslation();
  const fonts = useAppFonts();

  const [announcementsData, setAnnouncementsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  // Fetch Announcements API
  const fetchAnnouncements = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError(false);

      const response = await getAnnouncements();

      if (response?.status && Array.isArray(response.data)) {
        setAnnouncementsData(response.data);
      } else {
        setAnnouncementsData([]);
        setError(true);
      }
    } catch (apiError) {
      console.log('Announcements API Error:', apiError);
      setError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchAnnouncements();
  }, [fetchAnnouncements]);

  // Announcement List Item
  const renderAnnouncement = ({item}) => {
    const isImportant =
      item.is_highlighted === true ||
      item.is_highlighted === 1 ||
      item.is_highlighted === '1';

    return (
      <AnnouncementCard
        title={item.title}
        date={item.announcement_date}
        description={item.description}
        icon={isImportant ? Megaphone : Bell}
        important={isImportant}
      />
    );
  };

  // Loading State
  const renderLoading = () => (
    <View style={styles.emptyContainer}>
      <ActivityIndicator
        size="large"
        color={styles.emptyIcon.color}
      />
    </View>
  );

  // Error State
  const renderError = () => (
    <View style={styles.emptyContainer}>
      <Bell
        size={moderateScale(42)}
        color={styles.emptyIcon.color}
      />

      <Text
        style={[
          styles.emptyTitle,
          {fontFamily: fonts.bold},
        ]}>
        {t('events.loadError')}
      </Text>

      <Pressable
        style={styles.retryButton}
        onPress={() => fetchAnnouncements()}>
        <Text
          style={[
            styles.retryText,
            {fontFamily: fonts.semiBold},
          ]}>
          {t('events.retry')}
        </Text>
      </Pressable>
    </View>
  );

  // Empty State
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Bell
        size={moderateScale(42)}
        color={styles.emptyIcon.color}
      />

      <Text
        style={[
          styles.emptyTitle,
          {fontFamily: fonts.bold},
        ]}>
        {t('announcements.emptyTitle')}
      </Text>

      <Text
        style={[
          styles.emptyDescription,
          {fontFamily: fonts.regular},
        ]}>
        {t('announcements.emptyDescription')}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>

      <StatusBar
        backgroundColor={styles.container.backgroundColor}
        barStyle="dark-content"
      />

      {/* Common Header */}
      <AppHeader navigation={navigation} />

      {/* Announcements List */}
      {loading ? (
        renderLoading()
      ) : error && announcementsData.length === 0 ? (
        renderError()
      ) : (
        <FlatList
          data={announcementsData}
          renderItem={renderAnnouncement}
          keyExtractor={item => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => fetchAnnouncements(true)}
              colors={[styles.emptyIcon.color]}
            />
          }
          ListEmptyComponent={renderEmpty}
        />
      )}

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

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(70),
    paddingHorizontal: spacing(3),
  },

  emptyIcon: {
    color: theme.colors.primary,
  },

  emptyTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(17),
    color: theme.colors.primary,
    marginTop: spacing(1.8),
    textAlign: 'center',
  },

  emptyDescription: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(13),
    color: theme.colors.text,
    marginTop: spacing(0.8),
    textAlign: 'center',
  },

  retryButton: {
    marginTop: spacing(1.5),
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1),
    backgroundColor: theme.colors.primary,
    borderRadius: moderateScale(5),
  },

  retryText: {
    color: '#FFFFFF',
    fontSize: fontSize(13),
  },

}));

export default AnnouncementsScreen;












// import React, {useCallback, useEffect, useState} from 'react';

// import {
//   View,
//   Text,
//   FlatList,
//   StatusBar,
//   ActivityIndicator,
//   Pressable,
//   RefreshControl,
// } from 'react-native';

// import {useTranslation} from 'react-i18next';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   Megaphone,
//   Bell,
// } from 'lucide-react-native';

// import AppHeader from '../../components/common/AppHeader';
// import AnnouncementCard from '../../components/cards/AnnouncementCard';

// import {getAnnouncements} from '../../api/services/announcementService';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// const AnnouncementsScreen = ({navigation}) => {
//   const {t} = useTranslation();
//   const fonts = useAppFonts();

//   const [announcementsData, setAnnouncementsData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState(false);

//   // Fetch Announcements API
//   const fetchAnnouncements = useCallback(async (isRefresh = false) => {
//     try {
//       if (isRefresh) {
//         setRefreshing(true);
//       } else {
//         setLoading(true);
//       }

//       setError(false);

//       const response = await getAnnouncements();

//       if (response?.status && Array.isArray(response.data)) {
//         setAnnouncementsData(response.data);
//       } else {
//         setAnnouncementsData([]);
//         setError(true);
//       }
//     } catch (apiError) {
//       console.log('Announcements API Error:', apiError);
//       setError(true);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchAnnouncements();
//   }, [fetchAnnouncements]);

//   // Navigate to Announcement Details
//   const handleAnnouncementPress = item => {
//     navigation.navigate('AnnouncementDetails', {
//       announcement: {
//         ...item,
//         date: item.announcement_date,
//         important:
//           item.is_highlighted === true ||
//           item.is_highlighted === 1 ||
//           item.is_highlighted === '1',
//       },
//     });
//   };

//   // Announcement List Item
//   const renderAnnouncement = ({item}) => {
//     const isImportant =
//       item.is_highlighted === true ||
//       item.is_highlighted === 1 ||
//       item.is_highlighted === '1';

//     return (
//       <AnnouncementCard
//         title={item.title}
//         date={item.announcement_date}
//         description={item.description}
//         icon={isImportant ? Megaphone : Bell}
//         important={isImportant}
//         onPress={() => handleAnnouncementPress(item)}
//       />
//     );
//   };

//   // Loading State
//   const renderLoading = () => (
//     <View style={styles.emptyContainer}>
//       <ActivityIndicator
//         size="large"
//         color={styles.emptyIcon.color}
//       />
//     </View>
//   );

//   // Error State
//   const renderError = () => (
//     <View style={styles.emptyContainer}>
//       <Bell
//         size={moderateScale(42)}
//         color={styles.emptyIcon.color}
//       />

//       <Text
//         style={[
//           styles.emptyTitle,
//           {fontFamily: fonts.bold},
//         ]}>
//         {t('events.loadError')}
//       </Text>

//       <Pressable
//         style={styles.retryButton}
//         onPress={() => fetchAnnouncements()}>
//         <Text
//           style={[
//             styles.retryText,
//             {fontFamily: fonts.semiBold},
//           ]}>
//           {t('events.retry')}
//         </Text>
//       </Pressable>
//     </View>
//   );

//   // Empty State
//   const renderEmpty = () => (
//     <View style={styles.emptyContainer}>
//       <Bell
//         size={moderateScale(42)}
//         color={styles.emptyIcon.color}
//       />

//       <Text
//         style={[
//           styles.emptyTitle,
//           {fontFamily: fonts.bold},
//         ]}>
//         {t('announcements.emptyTitle')}
//       </Text>

//       <Text
//         style={[
//           styles.emptyDescription,
//           {fontFamily: fonts.regular},
//         ]}>
//         {t('announcements.emptyDescription')}
//       </Text>
//     </View>
//   );

//   return (
//     <View style={styles.container}>

//       <StatusBar
//         backgroundColor={styles.container.backgroundColor}
//         barStyle="dark-content"
//       />

//       {/* Common Header */}
//       <AppHeader navigation={navigation} />

//       {/* Announcements List */}
//       {loading ? (
//         renderLoading()
//       ) : error && announcementsData.length === 0 ? (
//         renderError()
//       ) : (
//         <FlatList
//           data={announcementsData}
//           renderItem={renderAnnouncement}
//           keyExtractor={item => item.id.toString()}
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={styles.listContent}
//           refreshControl={
//             <RefreshControl
//               refreshing={refreshing}
//               onRefresh={() => fetchAnnouncements(true)}
//               colors={[styles.emptyIcon.color]}
//             />
//           }
//           ListEmptyComponent={renderEmpty}
//         />
//       )}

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

//   emptyContainer: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: moderateScale(70),
//     paddingHorizontal: spacing(3),
//   },

//   emptyIcon: {
//     color: theme.colors.primary,
//   },

//   emptyTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(17),
//     color: theme.colors.primary,
//     marginTop: spacing(1.8),
//     textAlign: 'center',
//   },

//   emptyDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(13),
//     color: theme.colors.text,
//     marginTop: spacing(0.8),
//     textAlign: 'center',
//   },

//   retryButton: {
//     marginTop: spacing(1.5),
//     paddingHorizontal: spacing(2),
//     paddingVertical: spacing(1),
//     backgroundColor: theme.colors.primary,
//     borderRadius: moderateScale(5),
//   },

//   retryText: {
//     color: '#FFFFFF',
//     fontSize: fontSize(13),
//   },

// }));

// export default AnnouncementsScreen;



















// import React from 'react';

// import {
//   View,
//   Text,
//   FlatList,
//   StatusBar,
// } from 'react-native';

// import {useTranslation} from 'react-i18next';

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

// import useAppFonts from '../../hooks/useAppFonts';

// // Demo Announcements Data
// const announcementsData = [
//   {
//     id: '1',
//     title: 'Annual General Meeting',
//     date: '28 Dec 2026',
//     city: 'Jaipur',
//     description:
//       'The annual general meeting of Brahmin Samaj will be held at Jaipur.',
//     icon: Megaphone,
//     important: true,
//   },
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
//   const {t} = useTranslation();
//   const fonts = useAppFonts();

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

//             <Text
//               style={[
//                 styles.emptyTitle,
//                 {fontFamily: fonts.bold},
//               ]}>
//               {t('announcements.emptyTitle')}
//             </Text>

//             <Text
//               style={[
//                 styles.emptyDescription,
//                 {fontFamily: fonts.regular},
//               ]}>
//               {t('announcements.emptyDescription')}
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
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(17),
//     color: theme.colors.primary,
//     marginTop: spacing(1.8),
//   },

//   emptyDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(13),
//     color: theme.colors.text,
//     marginTop: spacing(0.8),
//     textAlign: 'center',
//   },

// }));

// export default AnnouncementsScreen;

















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
//     id: '1',
//     title: 'Annual General Meeting',
//     date: '28 Dec 2026',
//     city: 'Jaipur',
//     description:
//       'The annual general meeting of Brahmin Samaj will be held at Jaipur.',
//     icon: Megaphone,
//     important: true,
//   },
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
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(17),
//     color: theme.colors.primary,
//     marginTop: spacing(1.8),
//   },

//   emptyDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(13),
//     color: theme.colors.text,
//     marginTop: spacing(0.8),
//     textAlign: 'center',
//   },

// }));

// export default AnnouncementsScreen;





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
