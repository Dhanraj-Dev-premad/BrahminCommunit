
import React, {useState, useEffect, useCallback} from 'react';

import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {StyleSheet} from 'react-native-unistyles';

import {
  CalendarDays,
  Clock,
  MapPin,
} from 'lucide-react-native';

import AppHeader from '../../components/common/AppHeader';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

import {getEvents} from "../../api/services/eventService"

const EventsScreen = ({navigation}) => {
  const [selectedTab, setSelectedTab] = useState('upcoming');

  const [eventsData, setEventsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  const {t} = useTranslation();
  const fonts = useAppFonts();

  // Check whether event is upcoming or past
  const getEventCategory = eventDate => {
    if (!eventDate) {
      return null;
    }

    const [year, month, day] = eventDate.split('-').map(Number);

    if (!year || !month || !day) {
      return null;
    }

    const eventDateObject = new Date(year, month - 1, day);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return eventDateObject >= today ? 'upcoming' : 'past';
  };

  // Format date
  const formatEventDate = date => {
    if (!date) {
      return '';
    }

    const [year, month, day] = date.split('-');

    return `${day}-${month}-${year}`;
  };

  // Fetch Events API
  const fetchEvents = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError(false);

      const response = await getEvents();

      if (response?.status && Array.isArray(response.data)) {
        setEventsData(response.data);
      } else {
        setEventsData([]);
        setError(true);
      }
    } catch (apiError) {
      console.log('Events API Error:', apiError);

      setError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // Filter Events
  const filteredEvents = eventsData.filter(item => {
    return getEventCategory(item.event_date) === selectedTab;
  });

  // Navigate to Event Details
  const handleEventPress = event => {
    navigation.navigate('EventDetails', {
      event,
    });
  };

  // Event Card
  const renderEvent = ({item}) => {
    const category = getEventCategory(item.event_date);

    return (
      <View style={styles.eventCard}>

        {/* Event Image */}
        <View style={styles.imageContainer}>
          {item.image ? (
            <Image
              source={{uri: item.image}}
              style={styles.eventImage}
              resizeMode="cover"
            />
          ) : null}

          <View style={styles.statusBadge}>
            <Text
              style={[
                styles.statusText,
                {fontFamily: fonts.bold},
              ]}>
              {category === 'upcoming'
                ? t('events.upcomingEvents')
                : t('events.pastEvents')}
            </Text>
          </View>
        </View>

        {/* Event Information */}
        <View style={styles.eventContent}>
          <Text
            style={[
              styles.eventTitle,
              {fontFamily: fonts.bold},
            ]}>
            {item.title}
          </Text>

          {/* Date, Time and Location */}
          <View style={styles.eventInfo}>
            <View style={styles.infoItem}>
              <CalendarDays
                size={moderateScale(15)}
                color={styles.icon.color}
                strokeWidth={1.8}
              />

              <Text
                style={[
                  styles.infoText,
                  {fontFamily: fonts.regular},
                ]}>
                {formatEventDate(item.event_date)}
              </Text>
            </View>

            <View style={styles.infoItem}>
              <Clock
                size={moderateScale(15)}
                color={styles.icon.color}
                strokeWidth={1.8}
              />

              <Text
                style={[
                  styles.infoText,
                  {fontFamily: fonts.regular},
                ]}>
                {item.event_time}
              </Text>
            </View>

            <View style={styles.infoItem}>
              <MapPin
                size={moderateScale(15)}
                color={styles.icon.color}
                strokeWidth={1.8}
              />

              <Text
                style={[
                  styles.infoText,
                  {fontFamily: fonts.regular},
                ]}>
                {item.location}
              </Text>
            </View>
          </View>

          {/* Description */}
          <Text
            style={[
              styles.eventDescription,
              {fontFamily: fonts.regular},
            ]}>
            {item.description}
          </Text>

          {/* View Details */}
          <Pressable
            style={styles.detailsButton}
            onPress={() => handleEventPress(item)}>
            <Text
              style={[
                styles.detailsButtonText,
                {fontFamily: fonts.semiBold},
              ]}>
              {t('events.viewDetails')}
            </Text>
          </Pressable>
        </View>
      </View>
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

      {/* Event Tabs */}
      <View style={styles.tabContainer}>
        <Pressable
          style={[
            styles.tabButton,
            selectedTab === 'upcoming' && styles.activeTab,
          ]}
          onPress={() => setSelectedTab('upcoming')}>

          <CalendarDays
            size={moderateScale(16)}
            color={
              selectedTab === 'upcoming'
                ? styles.activeTabText.color
                : styles.icon.color
            }
          />

          <Text
            style={[
              styles.tabText,
              {fontFamily: fonts.medium},
              selectedTab === 'upcoming' && styles.activeTabText,
            ]}>
            {t('events.upcomingEvents')}
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.tabButton,
            selectedTab === 'past' && styles.activeTab,
          ]}
          onPress={() => setSelectedTab('past')}>

          <CalendarDays
            size={moderateScale(16)}
            color={
              selectedTab === 'past'
                ? styles.activeTabText.color
                : styles.icon.color
            }
          />

          <Text
            style={[
              styles.tabText,
              {fontFamily: fonts.medium},
              selectedTab === 'past' && styles.activeTabText,
            ]}>
            {t('events.pastEvents')}
          </Text>
        </Pressable>
      </View>

      {/* Loading */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator
            size="large"
            color={styles.icon.color}
          />
        </View>
      ) : error ? (

        /* Error State */
        <View style={styles.centerContainer}>
          <Text
            style={[
              styles.emptyTitle,
              {fontFamily: fonts.bold},
            ]}>
            {t('events.loadError')}
          </Text>

          <Pressable
            style={styles.detailsButton}
            onPress={() => fetchEvents()}>
            <Text
              style={[
                styles.detailsButtonText,
                {fontFamily: fonts.semiBold},
              ]}>
              {t('events.retry')}
            </Text>
          </Pressable>
        </View>
      ) : (

        /* Events List */
        <FlatList
          data={filteredEvents}
          renderItem={renderEvent}
          keyExtractor={item => String(item.id)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => fetchEvents(true)}
              colors={[styles.icon.color]}
            />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <CalendarDays
                size={moderateScale(42)}
                color={styles.icon.color}
              />

              <Text
                style={[
                  styles.emptyTitle,
                  {fontFamily: fonts.bold},
                ]}>
                {t('events.emptyTitle')}
              </Text>

              <Text
                style={[
                  styles.emptyDescription,
                  {fontFamily: fonts.regular},
                ]}>
                {t(
                  selectedTab === 'upcoming'
                    ? 'events.noUpcomingEvents'
                    : 'events.noPastEvents',
                )}
              </Text>
            </View>
          }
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

  icon: {
    color: theme.colors.primary,
  },

  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing(3),
  },

  // Event Tabs
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    marginHorizontal: spacing(2),
    marginTop: spacing(1.5),
    marginBottom: spacing(1.5),
    padding: spacing(0.5),
    borderRadius: moderateScale(4),
    borderWidth: 1,
    borderColor: theme.colors.border,
  },

  tabButton: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing(0.7),
    paddingVertical: spacing(1.3),
    paddingHorizontal: spacing(0.5),
    borderRadius: moderateScale(3),
  },

  activeTab: {
    backgroundColor: theme.colors.primary,
  },

  tabText: {
    fontFamily: theme.typography.fontFamily.medium,
    fontSize: fontSize(13),
    color: theme.colors.primary,
    flexShrink: 1,
    textAlign: 'center',
  },

  activeTabText: {
    color: theme.colors.secondary,
  },

  // Events List
  listContent: {
    paddingHorizontal: spacing(2),
    paddingBottom: spacing(2.5),
    flexGrow: 1,
  },

  // Event Card
  eventCard: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: spacing(1.3),
    marginBottom: spacing(1.5),
    borderRadius: moderateScale(5),
  },

  imageContainer: {
    width: '100%',
    aspectRatio: 1.75,
    borderRadius: moderateScale(10),
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: theme.colors.isFocused,
  },

  eventImage: {
    width: '100%',
    height: '100%',
  },

  statusBadge: {
    position: 'absolute',
    top: spacing(1.2),
    right: spacing(1.2),
    backgroundColor: theme.colors.isFocused,
    paddingHorizontal: spacing(1.5),
    paddingVertical: spacing(0.6),
    borderRadius: moderateScale(20),
  },

  statusText: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    fontSize: fontSize(11),
  },

  eventContent: {
    paddingTop: spacing(1.3),
  },

  eventTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(15),
    color: theme.colors.primary,
    marginBottom: spacing(1),
  },

  // Event Information
  eventInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: spacing(1.5),
    rowGap: spacing(0.8),
    marginBottom: spacing(1.1),
  },

  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(0.6),
  },

  infoText: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(11),
    color: theme.colors.text,
  },

  eventDescription: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(12),
    lineHeight: fontSize(20),
    color: theme.colors.text,
    opacity: 0.75,
    marginBottom: spacing(1.3),
  },

  // Details Button
  detailsButton: {
    alignSelf: 'center',
    minWidth: moderateScale(130),
    backgroundColor: theme.colors.primary,
    paddingHorizontal: spacing(2.8),
    paddingVertical: spacing(1.2),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(3),
  },

  detailsButtonText: {
    fontFamily: theme.typography.fontFamily.semiBold,
    color: theme.colors.secondary,
    fontSize: fontSize(13),
  },

  // Empty State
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
    textAlign: 'center',
  },

  emptyDescription: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(13),
    color: theme.colors.text,
    marginTop: spacing(0.8),
    textAlign: 'center',
  },
}));

export default EventsScreen;


















// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   Image,
//   FlatList,
//   Pressable,
//   StatusBar,
// } from 'react-native';

// import {useTranslation} from 'react-i18next';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   CalendarDays,
//   Clock,
//   MapPin,
// } from 'lucide-react-native';

// import AppHeader from '../../components/common/AppHeader';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// // Demo Events Data
// const eventsData = [
//   {
//     id: '1',
//     title: 'Brahmin Samaj Samuhik Sammelan',
//     date: '28 Dec 2026',
//     time: '10:00 AM',
//     location: 'Jaipur',
//     description:
//       'A grand community gathering to discuss social, educational and cultural initiatives.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
//     },
//   },
//   {
//     id: '2',
//     title: 'Varshik Havan & Sanskritik Karyakram',
//     date: '15 Jan 2027',
//     time: '09:00 AM',
//     location: 'Udaipur',
//     description:
//       'Annual havan and cultural program for the unity and well-being of our community.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=900',
//     },
//   },
//   {
//     id: '3',
//     title: 'Brahmin Samaj Annual Meet',
//     date: '10 Nov 2026',
//     time: '11:00 AM',
//     location: 'Jodhpur',
//     description:
//       'A memorable gathering celebrating community unity and cultural traditions.',
//     status: 'Completed',
//     category: 'past',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900',
//     },
//   },
//   {
//     id: '4',
//     title: 'Community Cultural Celebration',
//     date: '20 Oct 2026',
//     time: '06:00 PM',
//     location: 'Ajmer',
//     description:
//       'An evening dedicated to cultural activities, traditions and community bonding.',
//     status: 'Completed',
//     category: 'past',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
//     },
//   },
// ];

// const EventsScreen = ({navigation}) => {
//   const [selectedTab, setSelectedTab] = useState('upcoming');

//   const {t} = useTranslation();
//   const fonts = useAppFonts();

//   // Filter events according to selected tab
//   const filteredEvents = eventsData.filter(
//     item => item.category === selectedTab,
//   );

//   // Navigate to Event Details
//   const handleEventPress = event => {
//     navigation.navigate('EventDetails', {
//       event,
//     });
//   };

//   // Event Card
//   const renderEvent = ({item}) => {
//     return (
//       <View style={styles.eventCard}>

//         {/* Event Image */}
//         <View style={styles.imageContainer}>
//           <Image
//             source={item.image}
//             style={styles.eventImage}
//             resizeMode="cover"
//           />

//           <View style={styles.statusBadge}>
//             <Text
//               style={[
//                 styles.statusText,
//                 {fontFamily: fonts.bold},
//               ]}>
//               {item.status}
//             </Text>
//           </View>
//         </View>

//         {/* Event Information */}
//         <View style={styles.eventContent}>
//           <Text
//             style={[
//               styles.eventTitle,
//               {fontFamily: fonts.bold},
//             ]}>
//             {item.title}
//           </Text>

//           {/* Date, Time and Location */}
//           <View style={styles.eventInfo}>
//             <View style={styles.infoItem}>
//               <CalendarDays
//                 size={moderateScale(15)}
//                 color={styles.icon.color}
//                 strokeWidth={1.8}
//               />

//               <Text
//                 style={[
//                   styles.infoText,
//                   {fontFamily: fonts.regular},
//                 ]}>
//                 {item.date}
//               </Text>
//             </View>

//             <View style={styles.infoItem}>
//               <Clock
//                 size={moderateScale(15)}
//                 color={styles.icon.color}
//                 strokeWidth={1.8}
//               />

//               <Text
//                 style={[
//                   styles.infoText,
//                   {fontFamily: fonts.regular},
//                 ]}>
//                 {item.time}
//               </Text>
//             </View>

//             <View style={styles.infoItem}>
//               <MapPin
//                 size={moderateScale(15)}
//                 color={styles.icon.color}
//                 strokeWidth={1.8}
//               />

//               <Text
//                 style={[
//                   styles.infoText,
//                   {fontFamily: fonts.regular},
//                 ]}>
//                 {item.location}
//               </Text>
//             </View>
//           </View>

//           {/* Description */}
//           <Text
//             style={[
//               styles.eventDescription,
//               {fontFamily: fonts.regular},
//             ]}>
//             {item.description}
//           </Text>

//           {/* View Details */}
//           <Pressable
//             style={styles.detailsButton}
//             onPress={() => handleEventPress(item)}>
//             <Text
//               style={[
//                 styles.detailsButtonText,
//                 {fontFamily: fonts.semiBold},
//               ]}>
//               {t('events.viewDetails')}
//             </Text>
//           </Pressable>
//         </View>
//       </View>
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

//       {/* Event Tabs */}
//       <View style={styles.tabContainer}>
//         <Pressable
//           style={[
//             styles.tabButton,
//             selectedTab === 'upcoming' && styles.activeTab,
//           ]}
//           onPress={() => setSelectedTab('upcoming')}>

//           <CalendarDays
//             size={moderateScale(16)}
//             color={
//               selectedTab === 'upcoming'
//                 ? styles.activeTabText.color
//                 : styles.icon.color
//             }
//           />

//           <Text
//             style={[
//               styles.tabText,
//               {fontFamily: fonts.medium},
//               selectedTab === 'upcoming' && styles.activeTabText,
//             ]}>
//             {t('events.upcomingEvents')}
//           </Text>
//         </Pressable>

//         <Pressable
//           style={[
//             styles.tabButton,
//             selectedTab === 'past' && styles.activeTab,
//           ]}
//           onPress={() => setSelectedTab('past')}>

//           <CalendarDays
//             size={moderateScale(16)}
//             color={
//               selectedTab === 'past'
//                 ? styles.activeTabText.color
//                 : styles.icon.color
//             }
//           />

//           <Text
//             style={[
//               styles.tabText,
//               {fontFamily: fonts.medium},
//               selectedTab === 'past' && styles.activeTabText,
//             ]}>
//             {t('events.pastEvents')}
//           </Text>
//         </Pressable>
//       </View>

//       {/* Events List */}
//       <FlatList
//         data={filteredEvents}
//         renderItem={renderEvent}
//         keyExtractor={item => item.id}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//         ListEmptyComponent={
//           <View style={styles.emptyContainer}>
//             <CalendarDays
//               size={moderateScale(42)}
//               color={styles.icon.color}
//             />

//             <Text
//               style={[
//                 styles.emptyTitle,
//                 {fontFamily: fonts.bold},
//               ]}>
//               {t('events.emptyTitle')}
//             </Text>

//             <Text
//               style={[
//                 styles.emptyDescription,
//                 {fontFamily: fonts.regular},
//               ]}>
//               {t(
//                 selectedTab === 'upcoming'
//                   ? 'events.noUpcomingEvents'
//                   : 'events.noPastEvents',
//               )}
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

//   icon: {
//     color: theme.colors.primary,
//   },

//   // Event Tabs
//   tabContainer: {
//     flexDirection: 'row',
//     backgroundColor: theme.colors.card,
//     marginHorizontal: spacing(2),
//     marginTop: spacing(1.5),
//     marginBottom: spacing(1.5),
//     padding: spacing(0.5),
//     borderRadius: moderateScale(4),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//   },

//   tabButton: {
//     flex: 1,
//     minWidth: 0,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: spacing(0.7),
//     paddingVertical: spacing(1.3),
//     paddingHorizontal: spacing(0.5),
//     borderRadius: moderateScale(3),
//   },

//   activeTab: {
//     backgroundColor: theme.colors.primary,
//   },

//   tabText: {
//     fontFamily: theme.typography.fontFamily.medium,
//     fontSize: fontSize(13),
//     color: theme.colors.primary,
//     flexShrink: 1,
//     textAlign: 'center',
//   },

//   activeTabText: {
//     color: theme.colors.secondary,
//   },

//   // Events List
//   listContent: {
//     paddingHorizontal: spacing(2),
//     paddingBottom: spacing(2.5),
//     flexGrow: 1,
//   },

//   // Event Card
//   eventCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.3),
//     marginBottom: spacing(1.5),
//     borderRadius: moderateScale(5),
//   },

//   imageContainer: {
//     width: '100%',
//     aspectRatio: 1.75,
//     borderRadius: moderateScale(10),
//     overflow: 'hidden',
//     position: 'relative',
//     backgroundColor: theme.colors.isFocused,
//   },

//   eventImage: {
//     width: '100%',
//     height: '100%',
//   },

//   statusBadge: {
//     position: 'absolute',
//     top: spacing(1.2),
//     right: spacing(1.2),
//     backgroundColor: theme.colors.isFocused,
//     paddingHorizontal: spacing(1.5),
//     paddingVertical: spacing(0.6),
//     borderRadius: moderateScale(20),
//   },

//   statusText: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(11),
//   },

//   eventContent: {
//     paddingTop: spacing(1.3),
//   },

//   eventTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(15),
//     color: theme.colors.primary,
//     marginBottom: spacing(1),
//   },

//   // Event Information
//   eventInfo: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     alignItems: 'center',
//     columnGap: spacing(1.5),
//     rowGap: spacing(0.8),
//     marginBottom: spacing(1.1),
//   },

//   infoItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(0.6),
//   },

//   infoText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(11),
//     color: theme.colors.text,
//   },

//   eventDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     lineHeight: fontSize(20),
//     color: theme.colors.text,
//     opacity: 0.75,
//     marginBottom: spacing(1.3),
//   },

//   // Details Button
//   detailsButton: {
//     alignSelf: 'center',
//     minWidth: moderateScale(130),
//     backgroundColor: theme.colors.primary,
//     paddingHorizontal: spacing(2.8),
//     paddingVertical: spacing(1.2),
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: moderateScale(3),
//   },

//   detailsButtonText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: theme.colors.secondary,
//     fontSize: fontSize(13),
//   },

//   // Empty State
//   emptyContainer: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: moderateScale(70),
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

// export default EventsScreen;
























// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   Image,
//   FlatList,
//   Pressable,
//   StatusBar,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   CalendarDays,
//   Clock,
//   MapPin,
// } from 'lucide-react-native';

// import AppHeader from '../../components/common/AppHeader';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// // Demo Events Data
// const eventsData = [
//   {
//     id: '1',
//     title: 'Brahmin Samaj Samuhik Sammelan',
//     date: '28 Dec 2026',
//     time: '10:00 AM',
//     location: 'Jaipur',
//     description:
//       'A grand community gathering to discuss social, educational and cultural initiatives.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
//     },
//   },
//   {
//     id: '2',
//     title: 'Varshik Havan & Sanskritik Karyakram',
//     date: '15 Jan 2027',
//     time: '09:00 AM',
//     location: 'Udaipur',
//     description:
//       'Annual havan and cultural program for the unity and well-being of our community.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=900',
//     },
//   },
//   {
//     id: '3',
//     title: 'Brahmin Samaj Annual Meet',
//     date: '10 Nov 2026',
//     time: '11:00 AM',
//     location: 'Jodhpur',
//     description:
//       'A memorable gathering celebrating community unity and cultural traditions.',
//     status: 'Completed',
//     category: 'past',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900',
//     },
//   },
//   {
//     id: '4',
//     title: 'Community Cultural Celebration',
//     date: '20 Oct 2026',
//     time: '06:00 PM',
//     location: 'Ajmer',
//     description:
//       'An evening dedicated to cultural activities, traditions and community bonding.',
//     status: 'Completed',
//     category: 'past',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
//     },
//   },
// ];

// const EventsScreen = ({navigation}) => {
//   const [selectedTab, setSelectedTab] = useState('upcoming');

//   // Filter events according to selected tab
//   const filteredEvents = eventsData.filter(
//     item => item.category === selectedTab,
//   );

//   // Navigate to Event Details
//   const handleEventPress = event => {
//     navigation.navigate('EventDetails', {
//       event,
//     });
//   };

//   // Event Card
//   const renderEvent = ({item}) => {
//     return (
//       <View style={styles.eventCard}>
//         {/* Event Image */}
//         <View style={styles.imageContainer}>
//           <Image
//             source={item.image}
//             style={styles.eventImage}
//             resizeMode="cover"
//           />

//           <View style={styles.statusBadge}>
//             <Text style={styles.statusText}>
//               {item.status}
//             </Text>
//           </View>
//         </View>

//         {/* Event Information */}
//         <View style={styles.eventContent}>
//           <Text style={styles.eventTitle}>
//             {item.title}
//           </Text>

//           {/* Date, Time and Location */}
//           <View style={styles.eventInfo}>
//             <View style={styles.infoItem}>
//               <CalendarDays
//                 size={moderateScale(15)}
//                 color={styles.icon.color}
//                 strokeWidth={1.8}
//               />

//               <Text style={styles.infoText}>
//                 {item.date}
//               </Text>
//             </View>

//             <View style={styles.infoItem}>
//               <Clock
//                 size={moderateScale(15)}
//                 color={styles.icon.color}
//                 strokeWidth={1.8}
//               />

//               <Text style={styles.infoText}>
//                 {item.time}
//               </Text>
//             </View>

//             <View style={styles.infoItem}>
//               <MapPin
//                 size={moderateScale(15)}
//                 color={styles.icon.color}
//                 strokeWidth={1.8}
//               />

//               <Text style={styles.infoText}>
//                 {item.location}
//               </Text>
//             </View>
//           </View>

//           {/* Description */}
//           <Text style={styles.eventDescription}>
//             {item.description}
//           </Text>

//           {/* View Details */}
//           <Pressable
//             style={styles.detailsButton}
//             onPress={() => handleEventPress(item)}>
//             <Text style={styles.detailsButtonText}>
//               View Details
//             </Text>
//           </Pressable>
//         </View>
//       </View>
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

//       {/* Event Tabs */}
//       <View style={styles.tabContainer}>
//         <Pressable
//           style={[
//             styles.tabButton,
//             selectedTab === 'upcoming' && styles.activeTab,
//           ]}
//           onPress={() => setSelectedTab('upcoming')}>

//           <CalendarDays
//             size={moderateScale(16)}
//             color={
//               selectedTab === 'upcoming'
//                 ? styles.activeTabText.color
//                 : styles.icon.color
//             }
//           />

//           <Text
//             style={[
//               styles.tabText,
//               selectedTab === 'upcoming' && styles.activeTabText,
//             ]}>
//             Upcoming Events
//           </Text>
//         </Pressable>

//         <Pressable
//           style={[
//             styles.tabButton,
//             selectedTab === 'past' && styles.activeTab,
//           ]}
//           onPress={() => setSelectedTab('past')}>

//           <CalendarDays
//             size={moderateScale(16)}
//             color={
//               selectedTab === 'past'
//                 ? styles.activeTabText.color
//                 : styles.icon.color
//             }
//           />

//           <Text
//             style={[
//               styles.tabText,
//               selectedTab === 'past' && styles.activeTabText,
//             ]}>
//             Past Events
//           </Text>
//         </Pressable>
//       </View>

//       {/* Events List */}
//       <FlatList
//         data={filteredEvents}
//         renderItem={renderEvent}
//         keyExtractor={item => item.id}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//         ListEmptyComponent={
//           <View style={styles.emptyContainer}>
//             <CalendarDays
//               size={moderateScale(42)}
//               color={styles.icon.color}
//             />

//             <Text style={styles.emptyTitle}>
//               No Events Found
//             </Text>

//             <Text style={styles.emptyDescription}>
//               There are currently no {selectedTab} events.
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

//   icon: {
//     color: theme.colors.primary,
//   },

//   // Event Tabs
//   tabContainer: {
//     flexDirection: 'row',
//     backgroundColor: theme.colors.card,
//     marginHorizontal: spacing(2),
//     marginTop: spacing(1.5),
//     marginBottom: spacing(1.5),
//     padding: spacing(0.5),
//     borderRadius: moderateScale(4),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//   },

//   tabButton: {
//     flex: 1,
//     minWidth: 0,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: spacing(0.7),
//     paddingVertical: spacing(1.3),
//     paddingHorizontal: spacing(0.5),
//     borderRadius: moderateScale(3),
//   },

//   activeTab: {
//     backgroundColor: theme.colors.primary,
//   },

//   tabText: {
//     fontFamily: theme.typography.fontFamily.medium,
//     fontSize: fontSize(13),
//     color: theme.colors.primary,
//     flexShrink: 1,
//     textAlign: 'center',
//   },

//   activeTabText: {
//     color: theme.colors.secondary,
//   },

//   // Events List
//   listContent: {
//     paddingHorizontal: spacing(2),
//     paddingBottom: spacing(2.5),
//     flexGrow: 1,
//   },

//   // Event Card
//   eventCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.3),
//     marginBottom: spacing(1.5),
//     borderRadius: moderateScale(5),
//   },

//   imageContainer: {
//     width: '100%',
//     aspectRatio: 1.75,
//     borderRadius: moderateScale(10),
//     overflow: 'hidden',
//     position: 'relative',
//     backgroundColor: theme.colors.isFocused,
//   },

//   eventImage: {
//     width: '100%',
//     height: '100%',
//   },

//   statusBadge: {
//     position: 'absolute',
//     top: spacing(1.2),
//     right: spacing(1.2),
//     backgroundColor: theme.colors.isFocused,
//     paddingHorizontal: spacing(1.5),
//     paddingVertical: spacing(0.6),
//     borderRadius: moderateScale(20),
//   },

//   statusText: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(11),
//   },

//   eventContent: {
//     paddingTop: spacing(1.3),
//   },

//   eventTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(15),
//     color: theme.colors.primary,
//     marginBottom: spacing(1),
//   },

//   // Event Information
//   eventInfo: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     alignItems: 'center',
//     columnGap: spacing(1.5),
//     rowGap: spacing(0.8),
//     marginBottom: spacing(1.1),
//   },

//   infoItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(0.6),
//   },

//   infoText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(11),
//     color: theme.colors.text,
//   },

//   eventDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     lineHeight: fontSize(20),
//     color: theme.colors.text,
//     opacity: 0.75,
//     marginBottom: spacing(1.3),
//   },

//   // Details Button
//   detailsButton: {
//     alignSelf: 'center',
//     minWidth: moderateScale(130),
//     backgroundColor: theme.colors.primary,
//     paddingHorizontal: spacing(2.8),
//     paddingVertical: spacing(1.2),
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: moderateScale(3),
//   },

//   detailsButtonText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: theme.colors.secondary,
//     fontSize: fontSize(13),
//   },

//   // Empty State
//   emptyContainer: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: moderateScale(70),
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

// export default EventsScreen;














// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   Image,
//   FlatList,
//   Pressable,
//   StatusBar,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   CalendarDays,
//   Clock,
//   MapPin,
// } from 'lucide-react-native';

// import AppHeader from '../../components/common/AppHeader';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// // Demo Events Data
// const eventsData = [
//   {
//     id: '1',
//     title: 'Brahmin Samaj Samuhik Sammelan',
//     date: '28 Dec 2026',
//     time: '10:00 AM',
//     location: 'Jaipur',
//     description:
//       'A grand community gathering to discuss social, educational and cultural initiatives.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
//     },
//   },
//   {
//     id: '2',
//     title: 'Varshik Havan & Sanskritik Karyakram',
//     date: '15 Jan 2027',
//     time: '09:00 AM',
//     location: 'Udaipur',
//     description:
//       'Annual havan and cultural program for the unity and well-being of our community.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=900',
//     },
//   },
//   {
//     id: '3',
//     title: 'Brahmin Samaj Annual Meet',
//     date: '10 Nov 2026',
//     time: '11:00 AM',
//     location: 'Jodhpur',
//     description:
//       'A memorable gathering celebrating community unity and cultural traditions.',
//     status: 'Completed',
//     category: 'past',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900',
//     },
//   },
//   {
//     id: '4',
//     title: 'Community Cultural Celebration',
//     date: '20 Oct 2026',
//     time: '06:00 PM',
//     location: 'Ajmer',
//     description:
//       'An evening dedicated to cultural activities, traditions and community bonding.',
//     status: 'Completed',
//     category: 'past',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
//     },
//   },
// ];

// const EventsScreen = ({navigation}) => {
//   const [selectedTab, setSelectedTab] = useState('upcoming');

//   // Filter events according to selected tab
//   const filteredEvents = eventsData.filter(
//     item => item.category === selectedTab,
//   );

//   // Navigate to Event Details
//   const handleEventPress = event => {
//     navigation.navigate('EventDetails', {
//       event,
//     });
//   };

//   // Event Card
//   const renderEvent = ({item}) => {
//     return (
//       <View style={styles.eventCard}>
//         {/* Event Image */}
//         <View style={styles.imageContainer}>
//           <Image
//             source={item.image}
//             style={styles.eventImage}
//             resizeMode="cover"
//           />

//           <View style={styles.statusBadge}>
//             <Text style={styles.statusText}>
//               {item.status}
//             </Text>
//           </View>
//         </View>

//         {/* Event Information */}
//         <View style={styles.eventContent}>
//           <Text style={styles.eventTitle}>
//             {item.title}
//           </Text>

//           {/* Date, Time and Location */}
//           <View style={styles.eventInfo}>
//             <View style={styles.infoItem}>
//               <CalendarDays
//                 size={moderateScale(15)}
//                 color={styles.icon.color}
//                 strokeWidth={1.8}
//               />

//               <Text style={styles.infoText}>
//                 {item.date}
//               </Text>
//             </View>

//             <View style={styles.infoItem}>
//               <Clock
//                 size={moderateScale(15)}
//                 color={styles.icon.color}
//                 strokeWidth={1.8}
//               />

//               <Text style={styles.infoText}>
//                 {item.time}
//               </Text>
//             </View>

//             <View style={styles.infoItem}>
//               <MapPin
//                 size={moderateScale(15)}
//                 color={styles.icon.color}
//                 strokeWidth={1.8}
//               />

//               <Text style={styles.infoText}>
//                 {item.location}
//               </Text>
//             </View>
//           </View>

//           {/* Description */}
//           <Text style={styles.eventDescription}>
//             {item.description}
//           </Text>

//           {/* View Details */}
//           <Pressable
//             style={styles.detailsButton}
//             onPress={() => handleEventPress(item)}>
//             <Text style={styles.detailsButtonText}>
//               View Details
//             </Text>
//           </Pressable>
//         </View>
//       </View>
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

//       {/* Event Tabs */}
//       <View style={styles.tabContainer}>
//         <Pressable
//           style={[
//             styles.tabButton,
//             selectedTab === 'upcoming' && styles.activeTab,
//           ]}
//           onPress={() => setSelectedTab('upcoming')}>

//           <CalendarDays
//             size={moderateScale(16)}
//             color={
//               selectedTab === 'upcoming'
//                 ? styles.activeTabText.color
//                 : styles.icon.color
//             }
//           />

//           <Text
//             style={[
//               styles.tabText,
//               selectedTab === 'upcoming' && styles.activeTabText,
//             ]}>
//             Upcoming Events
//           </Text>
//         </Pressable>

//         <Pressable
//           style={[
//             styles.tabButton,
//             selectedTab === 'past' && styles.activeTab,
//           ]}
//           onPress={() => setSelectedTab('past')}>

//           <CalendarDays
//             size={moderateScale(16)}
//             color={
//               selectedTab === 'past'
//                 ? styles.activeTabText.color
//                 : styles.icon.color
//             }
//           />

//           <Text
//             style={[
//               styles.tabText,
//               selectedTab === 'past' && styles.activeTabText,
//             ]}>
//             Past Events
//           </Text>
//         </Pressable>
//       </View>

//       {/* Events List */}
//       <FlatList
//         data={filteredEvents}
//         renderItem={renderEvent}
//         keyExtractor={item => item.id}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//         ListEmptyComponent={
//           <View style={styles.emptyContainer}>
//             <CalendarDays
//               size={moderateScale(42)}
//               color={styles.icon.color}
//             />

//             <Text style={styles.emptyTitle}>
//               No Events Found
//             </Text>

//             <Text style={styles.emptyDescription}>
//               There are currently no {selectedTab} events.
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

//   icon: {
//     color: theme.colors.primary,
//   },

//   // Event Tabs
//   tabContainer: {
//     flexDirection: 'row',
//     backgroundColor: theme.colors.card,
//     marginHorizontal: spacing(2),
//     marginTop: spacing(1.5),
//     marginBottom: spacing(1.5),
//     padding: spacing(0.5),
//     borderRadius: moderateScale(4),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//   },

//   tabButton: {
//     flex: 1,
//     minWidth: 0,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: spacing(0.7),
//     paddingVertical: spacing(1.3),
//     paddingHorizontal: spacing(0.5),
//     borderRadius: moderateScale(3),
//   },

//   activeTab: {
//     backgroundColor: theme.colors.primary,
//   },

//   tabText: {
//     fontSize: fontSize(13),
//     color: theme.colors.primary,
//     fontWeight: '500',
//     flexShrink: 1,
//     textAlign: 'center',
//   },

//   activeTabText: {
//     color: theme.colors.secondary,
//   },

//   // Events List
//   listContent: {
//     paddingHorizontal: spacing(2),
//     paddingBottom: spacing(2.5),
//     flexGrow: 1,
//   },

//   // Event Card
//   eventCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.3),
//     marginBottom: spacing(1.5),
//     borderRadius: moderateScale(5),
//   },

//   imageContainer: {
//     width: '100%',
//     aspectRatio: 1.75,
//     borderRadius: moderateScale(10),
//     overflow: 'hidden',
//     position: 'relative',
//     backgroundColor: theme.colors.isFocused,
//   },

//   eventImage: {
//     width: '100%',
//     height: '100%',
//   },

//   statusBadge: {
//     position: 'absolute',
//     top: spacing(1.2),
//     right: spacing(1.2),
//     backgroundColor: theme.colors.isFocused,
//     paddingHorizontal: spacing(1.5),
//     paddingVertical: spacing(0.6),
//     borderRadius: moderateScale(20),
//   },

//   statusText: {
//     color: theme.colors.primary,
//     fontSize: fontSize(11),
//     fontWeight: '700',
//   },

//   eventContent: {
//     paddingTop: spacing(1.3),
//   },

//   eventTitle: {
//     fontSize: fontSize(15),
//     fontWeight: '700',
//     color: theme.colors.primary,
//     marginBottom: spacing(1),
//   },

//   // Event Information
//   eventInfo: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     alignItems: 'center',
//     columnGap: spacing(1.5),
//     rowGap: spacing(0.8),
//     marginBottom: spacing(1.1),
//   },

//   infoItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(0.6),
//   },

//   infoText: {
//     fontSize: fontSize(11),
//     color: theme.colors.text,
//   },

//   eventDescription: {
//     fontSize: fontSize(12),
//     lineHeight: fontSize(20),
//     color: theme.colors.text,
//     opacity: 0.75,
//     marginBottom: spacing(1.3),
//   },

//   // Details Button
//   detailsButton: {
//     alignSelf: 'center',
//     minWidth: moderateScale(130),
//     backgroundColor: theme.colors.primary,
//     paddingHorizontal: spacing(2.8),
//     paddingVertical: spacing(1.2),
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: moderateScale(3),
//   },

//   detailsButtonText: {
//     color: theme.colors.secondary,
//     fontSize: fontSize(13),
//     fontWeight: '600',
//   },

//   // Empty State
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

// export default EventsScreen;
