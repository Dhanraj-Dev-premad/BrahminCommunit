
import React, {useCallback, useEffect, useState} from 'react';

import {
  View,
  Text,
  StatusBar,
  ScrollView,
  ActivityIndicator,
  Pressable,
} from 'react-native';

import {useTranslation} from 'react-i18next';
import {StyleSheet} from 'react-native-unistyles';

import EventDetailsHeaderCard from '../../components/cards/EventDetailsHeaderCard';
import ScreenHeader from '../../components/common/ScreenHeader';

import {getEventDetails} from '../../api/services/eventService';

import useAppFonts from '../../hooks/useAppFonts';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

const EventDetailsScreen = ({navigation, route}) => {
  const {t} = useTranslation();
  const fonts = useAppFonts();

  // Receive selected event from EventsScreen
  const initialEvent = route.params?.event;
  const eventId = initialEvent?.id;

  const [eventDetails, setEventDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch Event Details API
  const fetchEventDetails = useCallback(async () => {
    if (!eventId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(false);

      const response = await getEventDetails(eventId);

      if (response?.status && response?.data) {
        setEventDetails(response.data);
      } else {
        setError(true);
      }
    } catch (apiError) {
      console.log('Event Details API Error:', apiError);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [eventId]);

  useEffect(() => {
    fetchEventDetails();
  }, [fetchEventDetails]);

  // API data or initial list data
  const event = eventDetails || initialEvent;

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={styles.container.backgroundColor}
        barStyle="dark-content"
      />

      <ScreenHeader
        title={t('events.eventDetails')}
        navigation={navigation}
      />

      {!eventId ? (
        <View style={styles.emptyContainer}>
          <Text
            style={[
              styles.emptyText,
              {fontFamily: fonts.regular},
            ]}>
            {t('events.detailsNotFound')}
          </Text>
        </View>
      ) : loading && !event ? (
        <View style={styles.emptyContainer}>
          <ActivityIndicator
            size="large"
            color={styles.loader.color}
          />
        </View>
      ) : error && !event ? (
        <View style={styles.emptyContainer}>
          <Text
            style={[
              styles.emptyText,
              {fontFamily: fonts.regular},
            ]}>
            {t('events.loadError')}
          </Text>

          <Pressable
            style={styles.retryButton}
            onPress={fetchEventDetails}>
            <Text
              style={[
                styles.retryText,
                {fontFamily: fonts.bold},
              ]}>
              {t('events.retry')}
            </Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}>

          {/* Event Header Card */}
          <EventDetailsHeaderCard event={event} />

          {/* About Event */}
          <View style={styles.descriptionCard}>
            <Text
              style={[
                styles.sectionTitle,
                {fontFamily: fonts.bold},
              ]}>
              {t('events.aboutEvent')}
            </Text>

            <Text
              style={[
                styles.description,
                {fontFamily: fonts.regular},
              ]}>
              {event.description || t('events.noDescription')}
            </Text>
          </View>

          {/* Retry option if API failed but list data exists */}
          {error && (
            <Pressable
              style={styles.retryButton}
              onPress={fetchEventDetails}>
              <Text
                style={[
                  styles.retryText,
                  {fontFamily: fonts.bold},
                ]}>
                {t('events.retry')}
              </Text>
            </Pressable>
          )}

        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  content: {
    padding: spacing(2),
    paddingBottom: spacing(4),
  },

  descriptionCard: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: spacing(2),
  },

  sectionTitle: {
    color: theme.colors.primary,
    fontSize: fontSize(16),
    marginBottom: spacing(1.5),
  },

  description: {
    color: theme.colors.text,
    fontSize: fontSize(14),
    lineHeight: moderateScale(23),
    opacity: 0.8,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing(3),
  },

  emptyText: {
    color: theme.colors.text,
    fontSize: fontSize(14),
    textAlign: 'center',
  },

  loader: {
    color: theme.colors.primary,
  },

  retryButton: {
    alignSelf: 'center',
    marginTop: spacing(2),
    padding: spacing(1.5),
  },

  retryText: {
    color: theme.colors.primary,
    fontSize: fontSize(14),
  },
}));

export default EventDetailsScreen;




// import React from 'react';

// import {
//   View,
//   Text,
//   StatusBar,
//   ScrollView,
// } from 'react-native';

// import {useTranslation} from 'react-i18next';
// import {StyleSheet} from 'react-native-unistyles';

// import EventDetailsHeaderCard from '../../components/cards/EventDetailsHeaderCard';
// import ScreenHeader from '../../components/common/ScreenHeader';

// import useAppFonts from '../../hooks/useAppFonts';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const EventDetailsScreen = ({navigation, route}) => {
//   const {t} = useTranslation();
//   const fonts = useAppFonts();

//   // Receive the selected event from EventsScreen
//   const event = route.params?.event;

//   if (!event) {
//     return (
//       <View style={styles.container}>
//         <StatusBar
//           backgroundColor={styles.container.backgroundColor}
//           barStyle="dark-content"
//         />

//         <ScreenHeader
//           title={t('events.eventDetails')}
//           navigation={navigation}
//         />

//         <View style={styles.emptyContainer}>
//           <Text
//             style={[
//               styles.emptyText,
//               {fontFamily: fonts.regular},
//             ]}>
//             {t('events.detailsNotFound')}
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <StatusBar
//         backgroundColor={styles.container.backgroundColor}
//         barStyle="dark-content"
//       />

//       {/* Common Header */}
//       <ScreenHeader
//         title={t('events.eventDetails')}
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.content}>

//         {/* Dynamic Event Details Card */}
//         <EventDetailsHeaderCard event={event} />

//         {/* About Event */}
//         <View style={styles.descriptionCard}>
//           <Text
//             style={[
//               styles.sectionTitle,
//               {fontFamily: fonts.bold},
//             ]}>
//             {t('events.aboutEvent')}
//           </Text>

//           <Text
//             style={[
//               styles.description,
//               {fontFamily: fonts.regular},
//             ]}>
//             {event.description || t('events.noDescription')}
//           </Text>
//         </View>

//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   content: {
//     padding: spacing(2),
//     paddingBottom: spacing(4),
//   },

//   descriptionCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(2),
//   },

//   sectionTitle: {
//     color: theme.colors.primary,
//     fontSize: fontSize(16),
//     marginBottom: spacing(1.5),
//   },

//   description: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(23),
//     opacity: 0.8,
//   },

//   emptyContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   emptyText: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//   },
// }));

// export default EventDetailsScreen;

// import React from 'react';

// import {
//   View,
//   Text,
//   StatusBar,
//   ScrollView,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';


// import EventDetailsHeaderCard from '../../components/cards/EventDetailsHeaderCard';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';
// import ScreenHeader from '../../components/common/ScreenHeader';

// const EventDetailsScreen = ({navigation, route}) => {

//   // Receive the selected event from EventsScreen
//   const event = route.params?.event;

//   if (!event) {
//     return (
//       <View style={styles.container}>
//         <StatusBar
//           backgroundColor={styles.container.backgroundColor}
//           barStyle="dark-content"
//         />

//         <ScreenHeader
//         title="Event Details"
//        navigation={navigation}
// />

//         <View style={styles.emptyContainer}>
//           <Text style={styles.emptyText}>
//             Event details not found.
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>

//       <StatusBar
//         backgroundColor={styles.container.backgroundColor}
//         barStyle="dark-content"
//       />

//       {/* Common Header */}
//       <ScreenHeader
//         title="Event Details"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.content}
//       >

//         {/* Dynamic Event Details Card */}
//         <EventDetailsHeaderCard event={event} />

//         {/* About Event */}
//         <View style={styles.descriptionCard}>

//           <Text style={styles.sectionTitle}>
//             About the event
//           </Text>

//           <Text style={styles.description}>
//             {event.description || 'No description available.'}
//           </Text>

//         </View>

//       </ScrollView>

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   content: {
//     padding: spacing(2),
//     paddingBottom: spacing(4),
//   },

//   descriptionCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(2),
//   },

//   sectionTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(16),
//     marginBottom: spacing(1.5),
//   },

//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(23),
//     opacity: 0.8,
//   },

//   emptyContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   emptyText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//   },
// }));

// export default EventDetailsScreen;







// import React from 'react';

// import {
//   View,
//   Text,
//   StatusBar,
//   ScrollView,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import AppHeader from '../../components/common/AppHeader';

// import EventDetailsHeaderCard from '../../components/cards/EventDetailsHeaderCard';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const EventDetailsScreen = ({navigation, route}) => {

//   // Receive the selected event from EventsScreen
//   const event = route.params?.event;

//   if (!event) {
//     return (
//       <View style={styles.container}>
//         <StatusBar
//           backgroundColor={styles.container.backgroundColor}
//           barStyle="dark-content"
//         />

//         <AppHeader
//           title="Event Details"
//           navigation={navigation}
//         />

//         <View style={styles.emptyContainer}>
//           <Text style={styles.emptyText}>
//             Event details not found.
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>

//       <StatusBar
//         backgroundColor={styles.container.backgroundColor}
//         barStyle="dark-content"
//       />

//       {/* Common Header */}
//       <AppHeader
//         title="Event Details"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.content}
//       >

//         {/* Dynamic Event Details Card */}
//         <EventDetailsHeaderCard event={event} />

//         {/* About Event */}
//         <View style={styles.descriptionCard}>

//           <Text style={styles.sectionTitle}>
//             About the event
//           </Text>

//           <Text style={styles.description}>
//             {event.description || 'No description available.'}
//           </Text>

//         </View>

//       </ScrollView>

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   content: {
//     padding: spacing(2),
//     paddingBottom: spacing(4),
//   },

//   descriptionCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(2),
//   },

//   sectionTitle: {
//     color: theme.colors.primary,
//     fontSize: fontSize(16),
//     fontWeight: '700',
//     marginBottom: spacing(1.5),
//   },

//   description: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(23),
//     opacity: 0.8,
//   },

//   emptyContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   emptyText: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//   },
// }));

// export default EventDetailsScreen;
