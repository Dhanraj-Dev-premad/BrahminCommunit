
import React from 'react';

import {
  View,
  Text,
  StatusBar,
  ScrollView,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';


import EventDetailsHeaderCard from '../../components/cards/EventDetailsHeaderCard';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';
import ScreenHeader from '../../components/common/ScreenHeader';

const EventDetailsScreen = ({navigation, route}) => {

  // Receive the selected event from EventsScreen
  const event = route.params?.event;

  if (!event) {
    return (
      <View style={styles.container}>
        <StatusBar
          backgroundColor={styles.container.backgroundColor}
          barStyle="dark-content"
        />

        <ScreenHeader
        title="Event Details"
       navigation={navigation}
/>

        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Event details not found.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <StatusBar
        backgroundColor={styles.container.backgroundColor}
        barStyle="dark-content"
      />

      {/* Common Header */}
      <ScreenHeader
        title="Event Details"
        navigation={navigation}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* Dynamic Event Details Card */}
        <EventDetailsHeaderCard event={event} />

        {/* About Event */}
        <View style={styles.descriptionCard}>

          <Text style={styles.sectionTitle}>
            About the event
          </Text>

          <Text style={styles.description}>
            {event.description || 'No description available.'}
          </Text>

        </View>

      </ScrollView>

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
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    fontSize: fontSize(16),
    marginBottom: spacing(1.5),
  },

  description: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(14),
    lineHeight: moderateScale(23),
    opacity: 0.8,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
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
