
import React from 'react';

import {
  View,
  Text,
  Image,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  CalendarDays,
  Clock,
  MapPin,
} from 'lucide-react-native';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

const EventDetailsHeaderCard = ({event}) => {
  if (!event) return null;

  return (
    <View style={styles.card}>

      {/* Event Image */}
      {event.image ? (
        <Image
          source={event.image}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderText}>
            No Event Image
          </Text>
        </View>
      )}

      {/* Event Status */}
      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>
          {event.status || 'Upcoming'}
        </Text>
      </View>

      {/* Event Title */}
      <Text style={styles.title}>
        {event.title}
      </Text>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Date and Time */}
      <View style={styles.infoRow}>

        <View style={styles.infoItem}>
          <CalendarDays
            size={moderateScale(15)}
            color={styles.icon.color}
            strokeWidth={1.8}
          />

          <View style={styles.infoTextContainer}>
            <Text style={styles.infoLabel}>Date</Text>
            <Text style={styles.infoValue}>
              {event.date || 'Not available'}
            </Text>
          </View>
        </View>

        <View style={styles.infoItem}>
          <Clock
            size={moderateScale(15)}
            color={styles.icon.color}
            strokeWidth={1.8}
          />

          <View style={styles.infoTextContainer}>
            <Text style={styles.infoLabel}>Time</Text>
            <Text style={styles.infoValue}>
              {event.time || 'Not available'}
            </Text>
          </View>
        </View>

      </View>

      {/* Location */}
      <View style={styles.locationRow}>
        <MapPin
          size={moderateScale(15)}
          color={styles.icon.color}
          strokeWidth={1.8}
        />

        <View style={styles.infoTextContainer}>
          <Text style={styles.infoLabel}>Location</Text>
          <Text style={styles.infoValue}>
            {event.location || 'Not available'}
          </Text>
        </View>
      </View>

    </View>
  );
};

const styles = StyleSheet.create(theme => ({

  card: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: spacing(2),
    marginBottom: spacing(2),
  },

  image: {
    width: '100%',
    aspectRatio: 1.75,
    borderRadius: moderateScale(10),
  },

  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1.75,
    backgroundColor: theme.colors.isFocused,
    borderRadius: moderateScale(10),
    justifyContent: 'center',
    alignItems: 'center',
  },

  placeholderText: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(13),
  },

  statusContainer: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.isFocused,
    paddingHorizontal: spacing(1.5),
    paddingVertical: spacing(0.6),
    borderRadius: moderateScale(20),
    marginTop: spacing(1.5),
    marginBottom: spacing(1.5),
  },

  statusText: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    fontSize: fontSize(11),
  },

  title: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    fontSize: fontSize(22),
    lineHeight: fontSize(29),
    marginBottom: spacing(2),
  },

  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginBottom: spacing(2),
  },

  infoRow: {
    flexDirection: 'row',
    marginBottom: spacing(1.5),
  },

  infoItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing(1.2),
    minWidth: 0,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing(1.2),
  },

  infoTextContainer: {
    flex: 1,
    minWidth: 0,
  },

  infoLabel: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    opacity: 0.65,
    fontSize: fontSize(11),
    marginBottom: spacing(0.3),
  },

  infoValue: {
    fontFamily: theme.typography.fontFamily.semiBold,
    color: theme.colors.text,
    fontSize: fontSize(13),
  },

  icon: {
    color: theme.colors.primary,
  },

}));

export default EventDetailsHeaderCard;




















// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   CalendarDays,
//   Clock,
//   MapPin,
// } from 'lucide-react-native';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const EventDetailsHeaderCard = ({event}) => {
//   if (!event) return null;

//   return (
//     <View style={styles.card}>

//       {/* Event Image */}
//       {event.image ? (
//         <Image
//           source={event.image}
//           style={styles.image}
//           resizeMode="cover"
//         />
//       ) : (
//         <View style={styles.imagePlaceholder}>
//           <Text style={styles.placeholderText}>
//             No Event Image
//           </Text>
//         </View>
//       )}

//       {/* Event Status */}
//       <View style={styles.statusContainer}>
//         <Text style={styles.statusText}>
//           {event.status || 'Upcoming'}
//         </Text>
//       </View>

//       {/* Event Title */}
//       <Text style={styles.title}>
//         {event.title}
//       </Text>

//       {/* Divider */}
//       <View style={styles.divider} />

//       {/* Date and Time */}
//       <View style={styles.infoRow}>

//         <View style={styles.infoItem}>
//           <CalendarDays
//             size={moderateScale(15)}
//             color={styles.icon.color}
//             strokeWidth={1.8}
//           />

//           <View style={styles.infoTextContainer}>
//             <Text style={styles.infoLabel}>Date</Text>
//             <Text style={styles.infoValue}>
//               {event.date || 'Not available'}
//             </Text>
//           </View>
//         </View>

//         <View style={styles.infoItem}>
//           <Clock
//             size={moderateScale(15)}
//             color={styles.icon.color}
//             strokeWidth={1.8}
//           />

//           <View style={styles.infoTextContainer}>
//             <Text style={styles.infoLabel}>Time</Text>
//             <Text style={styles.infoValue}>
//               {event.time || 'Not available'}
//             </Text>
//           </View>
//         </View>

//       </View>

//       {/* Location */}
//       <View style={styles.locationRow}>
//         <MapPin
//           size={moderateScale(15)}
//           color={styles.icon.color}
//           strokeWidth={1.8}
//         />

//         <View style={styles.infoTextContainer}>
//           <Text style={styles.infoLabel}>Location</Text>
//           <Text style={styles.infoValue}>
//             {event.location || 'Not available'}
//           </Text>
//         </View>
//       </View>

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   card: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(2),
//     marginBottom: spacing(2),
//   },

//   image: {
//     width: '100%',
//     aspectRatio: 1.75,
//     borderRadius: moderateScale(10),
//   },

//   imagePlaceholder: {
//     width: '100%',
//     aspectRatio: 1.75,
//     backgroundColor: theme.colors.isFocused,
//     borderRadius: moderateScale(10),
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   placeholderText: {
//     color: theme.colors.text,
//     fontSize: fontSize(13),
//   },

//   statusContainer: {
//     alignSelf: 'flex-start',
//     backgroundColor: theme.colors.isFocused,
//     paddingHorizontal: spacing(1.5),
//     paddingVertical: spacing(0.6),
//     borderRadius: moderateScale(20),
//     marginTop: spacing(1.5),
//     marginBottom: spacing(1.5),
//   },

//   statusText: {
//     color: theme.colors.primary,
//     fontSize: fontSize(11),
//     fontWeight: '700',
//   },

//   title: {
//     color: theme.colors.primary,
//     fontSize: fontSize(22),
//     fontWeight: '700',
//     lineHeight: fontSize(29),
//     marginBottom: spacing(2),
//   },

//   divider: {
//     height: 1,
//     backgroundColor: theme.colors.border,
//     marginBottom: spacing(2),
//   },

//   infoRow: {
//     flexDirection: 'row',
//     marginBottom: spacing(1.5),
//   },

//   infoItem: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     gap: spacing(1.2),
//   },

//   locationRow: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     gap: spacing(1.2),
//   },

//   infoTextContainer: {
//     flex: 1,
//   },

//   infoLabel: {
//     color: theme.colors.text,
//     opacity: 0.65,
//     fontSize: fontSize(11),
//     marginBottom: spacing(0.3),
//   },

//   infoValue: {
//     color: theme.colors.text,
//     fontSize: fontSize(13),
//     fontWeight: '600',
//   },

//   icon: {
//     color: theme.colors.primary,
//   },
// }));

// export default EventDetailsHeaderCard;
