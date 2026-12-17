
import React from 'react';

import {
  View,
  Text,
  ScrollView,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {StyleSheet} from 'react-native-unistyles';

import {
  Megaphone,
  CalendarDays,
  MapPin,
} from 'lucide-react-native';

import ScreenHeader from '../../components/common/ScreenHeader';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const AnnouncementDetailsScreen = ({navigation, route}) => {
  const {t} = useTranslation();
  const fonts = useAppFonts();

  // Get selected announcement
  const announcement = route.params?.announcement;

  const AnnouncementIcon = announcement?.icon || Megaphone;

  if (!announcement) {
    return (
      <View style={styles.container}>
        <ScreenHeader
          title={t('announcements.detailsTitle')}
          navigation={navigation}
        />

        <View style={styles.emptyContainer}>
          <Text
            style={[
              styles.emptyText,
              {fontFamily: fonts.regular},
            ]}>
            {t('announcements.detailsNotFound')}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* Reusable Header */}
      <ScreenHeader
        title={t('announcements.detailsTitle')}
        navigation={navigation}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* Announcement Details Card */}
        <View style={styles.detailsCard}>

          {/* Icon and Important Badge */}
          <View style={styles.topRow}>

            <View style={styles.iconContainer}>
              <AnnouncementIcon
                size={moderateScale(23)}
                color="#B72B32"
                strokeWidth={2}
              />
            </View>

            {announcement.important && (
              <View style={styles.importantBadge}>
                <Text
                  style={[
                    styles.importantText,
                    {fontFamily: fonts.bold},
                  ]}>
                  {t('common.important')}
                </Text>
              </View>
            )}

          </View>

          {/* Title */}
          <Text
            style={[
              styles.title,
              {fontFamily: fonts.bold},
            ]}>
            {announcement.title}
          </Text>

          {/* Description */}
          <Text
            style={[
              styles.description,
              {fontFamily: fonts.regular},
            ]}>
            {announcement.description ||
              t('announcements.noDescription')}
          </Text>

          <View style={styles.divider} />

          {/* Meeting Details */}
          <Text
            style={[
              styles.sectionTitle,
              {fontFamily: fonts.bold},
            ]}>
            {t('announcements.meetingDetails')}
          </Text>

          <View style={styles.infoRow}>

            {/* Date */}
            <View style={styles.infoItem}>
              <CalendarDays
                size={moderateScale(17)}
                color="#A66B32"
              />

              <View style={styles.infoTextContainer}>
                <Text
                  style={[
                    styles.infoLabel,
                    {fontFamily: fonts.regular},
                  ]}>
                  {t('common.date')}
                </Text>

                <Text
                  style={[
                    styles.infoValue,
                    {fontFamily: fonts.bold},
                  ]}>
                  {announcement.date || t('common.notSpecified')}
                </Text>
              </View>
            </View>

            {/* City */}
            <View style={styles.infoItem}>
              <MapPin
                size={moderateScale(17)}
                color="#63321F"
              />

              <View style={styles.infoTextContainer}>
                <Text
                  style={[
                    styles.infoLabel,
                    {fontFamily: fonts.regular},
                  ]}>
                  {t('announcements.city')}
                </Text>

                <Text
                  style={[
                    styles.infoValue,
                    {fontFamily: fonts.bold},
                  ]}>
                  {announcement.city || t('common.notSpecified')}
                </Text>
              </View>
            </View>

          </View>

          {/* Venue Information */}
          <View style={styles.noteContainer}>
            <Text
              style={[
                styles.noteText,
                {fontFamily: fonts.regular},
              ]}>
              {announcement.venue
                ? `${t('announcements.venue')}: ${announcement.venue}`
                : t('announcements.venueNotListed')}
            </Text>
          </View>

        </View>

      </ScrollView>
    </View>
  );
};

export default AnnouncementDetailsScreen;

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  content: {
    padding: spacing(2),
    paddingBottom: spacing(4),
  },

  detailsCard: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: spacing(2),
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1.5),
    marginBottom: spacing(1.5),
  },

  iconContainer: {
    width: moderateScale(45),
    height: moderateScale(45),
    borderRadius: moderateScale(11),
    backgroundColor: theme.colors.background,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  importantBadge: {
    backgroundColor: '#B72B32',
    paddingHorizontal: spacing(1.2),
    paddingVertical: spacing(0.7),
    borderRadius: moderateScale(6),
  },

  importantText: {
    fontFamily: theme.typography.fontFamily.bold,
    color: '#FFFFFF',
    fontSize: fontSize(11),
  },

  title: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.text,
    fontSize: fontSize(23),
    lineHeight: moderateScale(29),
    marginBottom: spacing(1.5),
  },

  description: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(14),
    lineHeight: moderateScale(23),
    opacity: 0.75,
  },

  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: spacing(2),
  },

  sectionTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.text,
    fontSize: fontSize(16),
    marginBottom: spacing(1.5),
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing(1),
    marginBottom: spacing(1.5),
  },

  infoItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1),
  },

  infoTextContainer: {
    flex: 1,
  },

  infoLabel: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(12),
    opacity: 0.65,
    marginBottom: spacing(0.4),
  },

  infoValue: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.text,
    fontSize: fontSize(14),
  },

  noteContainer: {
    backgroundColor: theme.colors.background,
    padding: spacing(1.5),
    marginTop: spacing(0.5),
  },

  noteText: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(12),
    lineHeight: moderateScale(20),
    opacity: 0.75,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyText: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(14),
  },
}));





// import React from 'react';

// import {
//   View,
//   Text,
//   ScrollView,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   Megaphone,
//   CalendarDays,
//   MapPin,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const AnnouncementDetailsScreen = ({navigation, route}) => {

//   // Get selected announcement
//   const announcement = route.params?.announcement;

//   const AnnouncementIcon = announcement?.icon || Megaphone;

//   if (!announcement) {
//     return (
//       <View style={styles.container}>
//         <ScreenHeader
//           title="Announcement Details"
//           navigation={navigation}
//         />

//         <View style={styles.emptyContainer}>
//           <Text style={styles.emptyText}>
//             Announcement details not found.
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>

//       {/* Reusable Header */}
//       <ScreenHeader
//         title="Announcement Details"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.content}
//       >

//         {/* Announcement Details Card */}
//         <View style={styles.detailsCard}>

//           {/* Icon and Important Badge */}
//           <View style={styles.topRow}>

//             <View style={styles.iconContainer}>
//               <AnnouncementIcon
//                 size={moderateScale(23)}
//                 color="#B72B32"
//                 strokeWidth={2}
//               />
//             </View>

//             {announcement.important && (
//               <View style={styles.importantBadge}>
//                 <Text style={styles.importantText}>
//                   Important
//                 </Text>
//               </View>
//             )}

//           </View>

//           {/* Title */}
//           <Text style={styles.title}>
//             {announcement.title}
//           </Text>

//           {/* Description */}
//           <Text style={styles.description}>
//             {announcement.description || 'No description available.'}
//           </Text>

//           <View style={styles.divider} />

//           {/* Meeting Details */}
//           <Text style={styles.sectionTitle}>
//             Meeting details
//           </Text>

//           <View style={styles.infoRow}>

//             {/* Date */}
//             <View style={styles.infoItem}>
//               <CalendarDays
//                 size={moderateScale(17)}
//                 color="#A66B32"
//               />

//               <View style={styles.infoTextContainer}>
//                 <Text style={styles.infoLabel}>
//                   Date
//                 </Text>

//                 <Text style={styles.infoValue}>
//                   {announcement.date || 'Not specified'}
//                 </Text>
//               </View>
//             </View>

//             {/* City */}
//             <View style={styles.infoItem}>
//               <MapPin
//                 size={moderateScale(17)}
//                 color="#63321F"
//               />

//               <View style={styles.infoTextContainer}>
//                 <Text style={styles.infoLabel}>
//                   City
//                 </Text>

//                 <Text style={styles.infoValue}>
//                   {announcement.city || 'Not specified'}
//                 </Text>
//               </View>
//             </View>

//           </View>

//           {/* Venue Information */}
//           <View style={styles.noteContainer}>
//             <Text style={styles.noteText}>
//               {announcement.venue
//                 ? `Venue: ${announcement.venue}`
//                 : 'The exact venue and start time are not listed in this announcement.'}
//             </Text>
//           </View>

//         </View>

//       </ScrollView>
//     </View>
//   );
// };

// export default AnnouncementDetailsScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   content: {
//     padding: spacing(2),
//     paddingBottom: spacing(4),
//   },

//   detailsCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(2),
//   },

//   topRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1.5),
//     marginBottom: spacing(1.5),
//   },

//   iconContainer: {
//     width: moderateScale(45),
//     height: moderateScale(45),
//     borderRadius: moderateScale(11),
//     backgroundColor: theme.colors.background,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   importantBadge: {
//     backgroundColor: '#B72B32',
//     paddingHorizontal: spacing(1.2),
//     paddingVertical: spacing(0.7),
//     borderRadius: moderateScale(6),
//   },

//   importantText: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: '#FFFFFF',
//     fontSize: fontSize(11),
//   },

//   title: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.text,
//     fontSize: fontSize(23),
//     lineHeight: moderateScale(29),
//     marginBottom: spacing(1.5),
//   },

//   description: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(23),
//     opacity: 0.75,
//   },

//   divider: {
//     height: 1,
//     backgroundColor: theme.colors.border,
//     marginVertical: spacing(2),
//   },

//   sectionTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.text,
//     fontSize: fontSize(16),
//     marginBottom: spacing(1.5),
//   },

//   infoRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     gap: spacing(1),
//     marginBottom: spacing(1.5),
//   },

//   infoItem: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1),
//   },

//   infoTextContainer: {
//     flex: 1,
//   },

//   infoLabel: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     opacity: 0.65,
//     marginBottom: spacing(0.4),
//   },

//   infoValue: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//   },

//   noteContainer: {
//     backgroundColor: theme.colors.background,
//     padding: spacing(1.5),
//     marginTop: spacing(0.5),
//   },

//   noteText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(20),
//     opacity: 0.75,
//   },

//   emptyContainer: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   emptyText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//   },
// }));










// import React from 'react';

// import {
//   View,
//   Text,
//   ScrollView,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   Megaphone,
//   CalendarDays,
//   MapPin,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const AnnouncementDetailsScreen = ({navigation, route}) => {

//   // Get selected announcement
//   const announcement = route.params?.announcement;

//   const AnnouncementIcon = announcement?.icon || Megaphone;

//   if (!announcement) {
//     return (
//       <View style={styles.container}>
//         <ScreenHeader
//           title="Announcement Details"
//           navigation={navigation}
//         />

//         <View style={styles.emptyContainer}>
//           <Text style={styles.emptyText}>
//             Announcement details not found.
//           </Text>
//         </View>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>

//       {/* Reusable Header */}
//       <ScreenHeader
//         title="Announcement Details"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.content}
//       >

//         {/* Announcement Details Card */}
//         <View style={styles.detailsCard}>

//           {/* Icon and Important Badge */}
//           <View style={styles.topRow}>

//             <View style={styles.iconContainer}>
//               <AnnouncementIcon
//                 size={moderateScale(23)}
//                 color="#B72B32"
//                 strokeWidth={2}
//               />
//             </View>

//             {announcement.important && (
//               <View style={styles.importantBadge}>
//                 <Text style={styles.importantText}>
//                   Important
//                 </Text>
//               </View>
//             )}

//           </View>

//           {/* Title */}
//           <Text style={styles.title}>
//             {announcement.title}
//           </Text>

//           {/* Description */}
//           <Text style={styles.description}>
//             {announcement.description || 'No description available.'}
//           </Text>

//           <View style={styles.divider} />

//           {/* Meeting Details */}
//           <Text style={styles.sectionTitle}>
//             Meeting details
//           </Text>

//           <View style={styles.infoRow}>

//             {/* Date */}
//             <View style={styles.infoItem}>
//               <CalendarDays
//                 size={moderateScale(17)}
//                 color="#A66B32"
//               />

//               <View style={styles.infoTextContainer}>
//                 <Text style={styles.infoLabel}>
//                   Date
//                 </Text>

//                 <Text style={styles.infoValue}>
//                   {announcement.date || 'Not specified'}
//                 </Text>
//               </View>
//             </View>

//             {/* City */}
//             <View style={styles.infoItem}>
//               <MapPin
//                 size={moderateScale(17)}
//                 color="#63321F"
//               />

//               <View style={styles.infoTextContainer}>
//                 <Text style={styles.infoLabel}>
//                   City
//                 </Text>

//                 <Text style={styles.infoValue}>
//                   {announcement.city || 'Not specified'}
//                 </Text>
//               </View>
//             </View>

//           </View>

//           {/* Venue Information */}
//           <View style={styles.noteContainer}>
//             <Text style={styles.noteText}>
//               {announcement.venue
//                 ? `Venue: ${announcement.venue}`
//                 : 'The exact venue and start time are not listed in this announcement.'}
//             </Text>
//           </View>

//         </View>

//       </ScrollView>
//     </View>
//   );
// };

// export default AnnouncementDetailsScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   content: {
//     padding: spacing(2),
//     paddingBottom: spacing(4),
//   },

//   detailsCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(2),
//   },

//   topRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1.5),
//     marginBottom: spacing(1.5),
//   },

//   iconContainer: {
//     width: moderateScale(45),
//     height: moderateScale(45),
//     borderRadius: moderateScale(11),
//     backgroundColor: theme.colors.background,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   importantBadge: {
//     backgroundColor: '#B72B32',
//     paddingHorizontal: spacing(1.2),
//     paddingVertical: spacing(0.7),
//     borderRadius: moderateScale(6),
//   },

//   importantText: {
//     color: '#FFFFFF',
//     fontSize: fontSize(11),
//     fontWeight: '700',
//   },

//   title: {
//     color: theme.colors.text,
//     fontSize: fontSize(23),
//     fontWeight: '800',
//     lineHeight: moderateScale(29),
//     marginBottom: spacing(1.5),
//   },

//   description: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(23),
//     opacity: 0.75,
//   },

//   divider: {
//     height: 1,
//     backgroundColor: theme.colors.border,
//     marginVertical: spacing(2),
//   },

//   sectionTitle: {
//     color: theme.colors.text,
//     fontSize: fontSize(16),
//     fontWeight: '700',
//     marginBottom: spacing(1.5),
//   },

//   infoRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     gap: spacing(1),
//     marginBottom: spacing(1.5),
//   },

//   infoItem: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1),
//   },

//   infoTextContainer: {
//     flex: 1,
//   },

//   infoLabel: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     opacity: 0.65,
//     marginBottom: spacing(0.4),
//   },

//   infoValue: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//     fontWeight: '700',
//   },

//   noteContainer: {
//     backgroundColor: theme.colors.background,
//     padding: spacing(1.5),
//     marginTop: spacing(0.5),
//   },

//   noteText: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(20),
//     opacity: 0.75,
//   },

//   emptyContainer: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   emptyText: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//   },
// }));
