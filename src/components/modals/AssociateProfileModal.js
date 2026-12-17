
import React from 'react';

import {
  View,
  Text,
  Image,
  Modal,
  Pressable,
  ScrollView,
  Linking,
} from 'react-native';

import {
  X,
  Phone,
  Mail,
  MapPin,
  Users,
  MessageSquare,
  UserRound,
} from 'lucide-react-native';

import {useTranslation} from 'react-i18next';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const AssociateProfileModal = ({
  visible,
  associate,
  onClose,
  onSendMessage,
  onContact,
}) => {
  const fonts = useAppFonts();
  const {t} = useTranslation();

  if (!associate) {
    return null;
  }

  const handleContact = () => {
    if (onContact) {
      onContact(associate);
      return;
    }

    if (associate.phone) {
      Linking.openURL(`tel:${associate.phone}`);
    }
  };

  const profileImage =
    associate.imageSource || associate.image;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}>

      {/* Background Overlay */}
      <Pressable
        style={styles.overlay}
        onPress={onClose}>

        {/* Modal Container */}
        <Pressable
          style={styles.modalContainer}
          onPress={event => event.stopPropagation()}>

          {/* Header */}
          <View style={styles.header}>

            <Text
              style={[
                styles.headerTitle,
                {fontFamily: fonts.semiBold},
              ]}>
              {t('associates.details')}
            </Text>

            <Pressable
              onPress={onClose}
              hitSlop={10}
              style={styles.closeButton}>

              <X
                size={moderateScale(21)}
                color="#FFFFFF"
              />

            </Pressable>

          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}>

            {/* Profile Information */}
            <View style={styles.profileContainer}>

              {/* Profile Image */}
              <View style={styles.imageContainer}>

                {profileImage ? (
                  <Image
                    source={
                      typeof profileImage === 'string'
                        ? {uri: profileImage}
                        : profileImage
                    }
                    style={styles.profileImage}
                    resizeMode="cover"
                  />
                ) : (
                  <UserRound
                    size={moderateScale(55)}
                    color={styles.placeholderIcon.color}
                  />
                )}

              </View>

              {/* Personal Information */}
              <View style={styles.profileInfo}>

                <Text
                  style={[
                    styles.name,
                    {fontFamily: fonts.bold},
                  ]}>
                  {associate.name}
                </Text>

                <Text
                  style={[
                    styles.designation,
                    {fontFamily: fonts.regular},
                  ]}>
                  {associate.designation}
                </Text>

                {/* Phone */}
                {associate.phone ? (
                  <View style={styles.infoRow}>
                    <Phone
                      size={moderateScale(15)}
                      color={styles.icon.color}
                    />

                    <Text
                      style={[
                        styles.infoText,
                        {fontFamily: fonts.regular},
                      ]}>
                      {associate.phone}
                    </Text>
                  </View>
                ) : null}

                {/* Email */}
                {associate.email ? (
                  <View style={styles.infoRow}>
                    <Mail
                      size={moderateScale(15)}
                      color={styles.icon.color}
                    />

                    <Text
                      style={[
                        styles.infoText,
                        {fontFamily: fonts.regular},
                      ]}>
                      {associate.email}
                    </Text>
                  </View>
                ) : null}

                {/* Location */}
                {associate.location ? (
                  <View style={styles.infoRow}>
                    <MapPin
                      size={moderateScale(15)}
                      color={styles.icon.color}
                    />

                    <Text
                      style={[
                        styles.infoText,
                        {fontFamily: fonts.regular},
                      ]}>
                      {associate.location}
                    </Text>
                  </View>
                ) : null}

              </View>

            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* About Associate */}
            <View style={styles.aboutContainer}>

              <View style={styles.aboutHeading}>

                <Users
                  size={moderateScale(25)}
                  color={styles.aboutIcon.color}
                />

                <Text
                  style={[
                    styles.aboutTitle,
                    {fontFamily: fonts.bold},
                  ]}>
                  {t('associates.about')}
                </Text>

              </View>

              <Text
                style={[
                  styles.aboutDescription,
                  {fontFamily: fonts.regular},
                ]}>
                {associate.about ||
                  t('associates.noAdditionalInfo')}
              </Text>

            </View>

            {/* Action Buttons */}
            <View style={styles.actionContainer}>

              {/* Send Message */}
              <Pressable
                style={styles.messageButton}
                onPress={() => onSendMessage?.(associate)}>

                <MessageSquare
                  size={moderateScale(15)}
                  color={styles.buttonText.color}
                />

                <Text
                  style={[
                    styles.buttonText,
                    {fontFamily: fonts.semiBold},
                  ]}>
                  {t('associates.sendMessage')}
                </Text>

              </Pressable>

              {/* Contact Member */}
              <Pressable
                style={styles.contactButton}
                onPress={handleContact}>

                <Phone
                  size={moderateScale(15)}
                  color="#FFFFFF"
                />

                <Text
                  style={[
                    styles.contactButtonText,
                    {fontFamily: fonts.semiBold},
                  ]}>
                  {t('associates.contactMember')}
                </Text>

              </Pressable>

            </View>

          </ScrollView>

        </Pressable>

      </Pressable>

    </Modal>
  );
};

const styles = StyleSheet.create(theme => ({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing(2),
  },

  modalContainer: {
    width: '100%',
    maxHeight: '85%',
    backgroundColor: theme.colors.card,
    borderRadius: moderateScale(5),
    overflow: 'hidden',
    elevation: 10,
  },

  // Header
  header: {
    height: moderateScale(46),
    backgroundColor: '#61230F',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing(2),
  },

  headerTitle: {
    fontSize: fontSize(17),
    color: '#FFFFFF',
  },

  closeButton: {
    padding: spacing(0.5),
  },

  // Profile
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing(2),
    gap: spacing(1.5),
  },

  imageContainer: {
    width: moderateScale(115),
    height: moderateScale(115),
    backgroundColor: theme.colors.background,
    borderRadius: moderateScale(8),
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileImage: {
    width: '100%',
    height: '100%',
  },

  placeholderIcon: {
    color: theme.colors.text,
  },

  profileInfo: {
    flex: 1,
    gap: spacing(0.7),
  },

  name: {
    fontSize: fontSize(17),
    color: theme.colors.text,
  },

  designation: {
    fontSize: fontSize(11),
    color: theme.colors.text,
    marginBottom: spacing(0.5),
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1),
  },

  icon: {
    color: '#61230F',
  },

  infoText: {
    flex: 1,
    fontSize: fontSize(12),
    color: theme.colors.text,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginHorizontal: spacing(2),
  },

  // About
  aboutContainer: {
    paddingHorizontal: spacing(2),
    paddingTop: spacing(2),
    paddingBottom: spacing(1),
  },

  aboutHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1.2),
    marginBottom: spacing(1),
  },

  aboutIcon: {
    color: '#61230F',
  },

  aboutTitle: {
    fontSize: fontSize(16),
    color: '#61230F',
  },

  aboutDescription: {
    fontSize: fontSize(12),
    lineHeight: fontSize(19),
    color: theme.colors.text,
    paddingLeft: spacing(3),
  },

  // Buttons
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing(1.5),
    paddingHorizontal: spacing(2),
    paddingTop: spacing(2),
    paddingBottom: spacing(2),
  },

  messageButton: {
    flex: 1,
    minHeight: moderateScale(42),
    borderWidth: 1,
    borderColor: '#61230F',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing(1),
  },

  buttonText: {
    fontSize: fontSize(11),
    color: '#61230F',
  },

  contactButton: {
    flex: 1,
    minHeight: moderateScale(42),
    backgroundColor: '#61230F',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing(1),
  },

  contactButtonText: {
    fontSize: fontSize(11),
    color: '#FFFFFF',
  },
}));

export default AssociateProfileModal;









// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   Modal,
//   Pressable,
//   ScrollView,
//   Linking,
// } from 'react-native';

// import {
//   X,
//   Phone,
//   Mail,
//   MapPin,
//   Users,
//   MessageSquare,
//   UserRound,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const AssociateProfileModal = ({
//   visible,
//   associate,
//   onClose,
//   onSendMessage,
//   onContact,
// }) => {
//   if (!associate) {
//     return null;
//   }

//   const handleContact = () => {
//     if (onContact) {
//       onContact(associate);
//       return;
//     }

//     if (associate.phone) {
//       Linking.openURL(`tel:${associate.phone}`);
//     }
//   };

//   const profileImage =
//     associate.imageSource || associate.image;

//   return (
//     <Modal
//       visible={visible}
//       transparent
//       animationType="fade"
//       statusBarTranslucent
//       onRequestClose={onClose}>

//       {/* Background Overlay */}
//       <Pressable
//         style={styles.overlay}
//         onPress={onClose}>

//         {/* Modal Container */}
//         <Pressable
//           style={styles.modalContainer}
//           onPress={event => event.stopPropagation()}>

//           {/* Header */}
//           <View style={styles.header}>

//             <Text style={styles.headerTitle}>
//               Associates Details
//             </Text>

//             <Pressable
//               onPress={onClose}
//               hitSlop={10}
//               style={styles.closeButton}>

//               <X
//                 size={moderateScale(21)}
//                 color="#FFFFFF"
//               />

//             </Pressable>

//           </View>

//           <ScrollView
//             showsVerticalScrollIndicator={false}
//             bounces={false}>

//             {/* Profile Information */}
//             <View style={styles.profileContainer}>

//               {/* Profile Image */}
//               <View style={styles.imageContainer}>

//                 {profileImage ? (
//                   <Image
//                     source={
//                       typeof profileImage === 'string'
//                         ? {uri: profileImage}
//                         : profileImage
//                     }
//                     style={styles.profileImage}
//                     resizeMode="cover"
//                   />
//                 ) : (
//                   <UserRound
//                     size={moderateScale(55)}
//                     color={styles.placeholderIcon.color}
//                   />
//                 )}

//               </View>

//               {/* Personal Information */}
//               <View style={styles.profileInfo}>

//                 <Text style={styles.name}>
//                   {associate.name}
//                 </Text>

//                 <Text style={styles.designation}>
//                   {associate.designation}
//                 </Text>

//                 {/* Phone */}
//                 {associate.phone ? (
//                   <View style={styles.infoRow}>
//                     <Phone
//                       size={moderateScale(15)}
//                       color={styles.icon.color}
//                     />

//                     <Text style={styles.infoText}>
//                       {associate.phone}
//                     </Text>
//                   </View>
//                 ) : null}

//                 {/* Email */}
//                 {associate.email ? (
//                   <View style={styles.infoRow}>
//                     <Mail
//                       size={moderateScale(15)}
//                       color={styles.icon.color}
//                     />

//                     <Text style={styles.infoText}>
//                       {associate.email}
//                     </Text>
//                   </View>
//                 ) : null}

//                 {/* Location */}
//                 {associate.location ? (
//                   <View style={styles.infoRow}>
//                     <MapPin
//                       size={moderateScale(15)}
//                       color={styles.icon.color}
//                     />

//                     <Text style={styles.infoText}>
//                       {associate.location}
//                     </Text>
//                   </View>
//                 ) : null}

//               </View>

//             </View>

//             {/* Divider */}
//             <View style={styles.divider} />

//             {/* About Associate */}
//             <View style={styles.aboutContainer}>

//               <View style={styles.aboutHeading}>

//                 <Users
//                   size={moderateScale(25)}
//                   color={styles.aboutIcon.color}
//                 />

//                 <Text style={styles.aboutTitle}>
//                   About Associates
//                 </Text>

//               </View>

//               <Text style={styles.aboutDescription}>
//                 {associate.about ||
//                   'No additional information available about this associate.'}
//               </Text>

//             </View>

//             {/* Action Buttons */}
//             <View style={styles.actionContainer}>

//               {/* Send Message */}
//               <Pressable
//                 style={styles.messageButton}
//                 onPress={() => onSendMessage?.(associate)}>

//                 <MessageSquare
//                   size={moderateScale(15)}
//                   color={styles.buttonText.color}
//                 />

//                 <Text style={styles.buttonText}>
//                   Send Message
//                 </Text>

//               </Pressable>

//               {/* Contact Member */}
//               <Pressable
//                 style={styles.contactButton}
//                 onPress={handleContact}>

//                 <Phone
//                   size={moderateScale(15)}
//                   color="#FFFFFF"
//                 />

//                 <Text style={styles.contactButtonText}>
//                   Contact Member
//                 </Text>

//               </Pressable>

//             </View>

//           </ScrollView>

//         </Pressable>

//       </Pressable>

//     </Modal>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   overlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.55)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: spacing(2),
//   },

//   modalContainer: {
//     width: '100%',
//     maxHeight: '85%',
//     backgroundColor: theme.colors.card,
//     borderRadius: moderateScale(5),
//     overflow: 'hidden',
//     elevation: 10,
//   },

//   // Header

//   header: {
//     height: moderateScale(46),
//     backgroundColor: '#61230F',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: spacing(2),
//   },

//   headerTitle: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     fontSize: fontSize(17),
//     color: '#FFFFFF',
//   },

//   closeButton: {
//     padding: spacing(0.5),
//   },

//   // Profile

//   profileContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: spacing(2),
//     gap: spacing(1.5),
//   },

//   imageContainer: {
//     width: moderateScale(115),
//     height: moderateScale(115),
//     backgroundColor: theme.colors.background,
//     borderRadius: moderateScale(8),
//     overflow: 'hidden',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   profileImage: {
//     width: '100%',
//     height: '100%',
//   },

//   placeholderIcon: {
//     color: theme.colors.text,
//   },

//   profileInfo: {
//     flex: 1,
//     gap: spacing(0.7),
//   },

//   name: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(17),
//     color: theme.colors.text,
//   },

//   designation: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(11),
//     color: theme.colors.text,
//     marginBottom: spacing(0.5),
//   },

//   infoRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1),
//   },

//   icon: {
//     color: '#61230F',
//   },

//   infoText: {
//     flex: 1,
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     color: theme.colors.text,
//   },

//   // Divider

//   divider: {
//     height: 1,
//     backgroundColor: theme.colors.border,
//     marginHorizontal: spacing(2),
//   },

//   // About

//   aboutContainer: {
//     paddingHorizontal: spacing(2),
//     paddingTop: spacing(2),
//     paddingBottom: spacing(1),
//   },

//   aboutHeading: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1.2),
//     marginBottom: spacing(1),
//   },

//   aboutIcon: {
//     color: '#61230F',
//   },

//   aboutTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(16),
//     color: '#61230F',
//   },

//   aboutDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     lineHeight: fontSize(19),
//     color: theme.colors.text,
//     paddingLeft: spacing(3),
//   },

//   // Buttons

//   actionContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     gap: spacing(1.5),
//     paddingHorizontal: spacing(2),
//     paddingTop: spacing(2),
//     paddingBottom: spacing(2),
//   },

//   messageButton: {
//     flex: 1,
//     minHeight: moderateScale(42),
//     borderWidth: 1,
//     borderColor: '#61230F',
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     gap: spacing(1),
//   },

//   buttonText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     fontSize: fontSize(11),
//     color: '#61230F',
//   },

//   contactButton: {
//     flex: 1,
//     minHeight: moderateScale(42),
//     backgroundColor: '#61230F',
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     gap: spacing(1),
//   },

//   contactButtonText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     fontSize: fontSize(11),
//     color: '#FFFFFF',
//   },
// }));

// export default AssociateProfileModal;