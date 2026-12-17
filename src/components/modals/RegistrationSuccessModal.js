
import React from 'react';

import {
  View,
  Text,
  Modal,
  Pressable,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {Check, X} from 'lucide-react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

const RegistrationSuccessModal = ({
  visible,
  referenceId,
  onClose,
}) => {
  const fonts = useAppFonts();
  const {t} = useTranslation();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}>

      <View style={styles.overlay}>

        <View style={styles.modalContainer}>

          {/* HEADER */}
          <View style={styles.header}>

            <View style={styles.headerContent}>

              <Text
                style={[
                  styles.headerLabel,
                  {fontFamily: fonts.medium},
                ]}>
                {t('registrationSuccess.headerLabel')}
              </Text>

              <Text
                style={[
                  styles.headerTitle,
                  {fontFamily: fonts.bold},
                ]}>
                {t('registrationSuccess.thankYou')}
              </Text>

              <Text
                style={[
                  styles.headerDescription,
                  {fontFamily: fonts.regular},
                ]}>
                {t('registrationSuccess.headerDescription')}
              </Text>

            </View>

            <Pressable
              style={styles.closeButton}
              onPress={onClose}
              hitSlop={10}>

              <X
                size={moderateScale(20)}
                color="#FFFFFF"
              />

            </Pressable>

          </View>

          {/* BODY */}
          <View style={styles.body}>

            {/* SUCCESS ICON */}
            <View style={styles.successIconContainer}>

              <Check
                size={moderateScale(37)}
                color="#087A55"
                strokeWidth={2.5}
              />

            </View>

            {/* SUCCESS MESSAGE */}
            <Text
              style={[
                styles.successTitle,
                {fontFamily: fonts.bold},
              ]}>
              {t('registrationSuccess.successTitle')}
            </Text>

            <Text
              style={[
                styles.successDescription,
                {fontFamily: fonts.regular},
              ]}>
              {t('registrationSuccess.successDescription')}
            </Text>

            {/* APPLICATION DETAILS */}
            <View style={styles.detailsContainer}>

              <View style={styles.detailRow}>

                <Text
                  style={[
                    styles.detailLabel,
                    {fontFamily: fonts.regular},
                  ]}>
                  {t('registrationSuccess.referenceId')}
                </Text>

                <Text
                  style={[
                    styles.referenceId,
                    {fontFamily: fonts.bold},
                  ]}>
                  {referenceId}
                </Text>

              </View>

              <View style={styles.divider} />

              <View style={styles.detailRow}>

                <Text
                  style={[
                    styles.detailLabel,
                    {fontFamily: fonts.regular},
                  ]}>
                  {t('registrationSuccess.applicationStatus')}
                </Text>

                <View style={styles.statusBadge}>

                  <View style={styles.statusDot} />

                  <Text
                    style={[
                      styles.statusText,
                      {fontFamily: fonts.medium},
                    ]}>
                    {t('registrationSuccess.underReview')}
                  </Text>

                </View>

              </View>

            </View>

            {/* DONE BUTTON */}
            <Pressable
              style={({pressed}) => [
                styles.doneButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={onClose}>

              <Text
                style={[
                  styles.doneButtonText,
                  {fontFamily: fonts.semiBold},
                ]}>
                {t('registrationSuccess.done')}
              </Text>

            </Pressable>

          </View>

        </View>

      </View>

    </Modal>
  );
};

export default RegistrationSuccessModal;

// STYLES

const styles = StyleSheet.create(theme => ({

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(12),
  },

  modalContainer: {
    width: '100%',
    maxWidth: moderateScale(500),
    backgroundColor: '#F8F4F0',
    borderRadius: moderateScale(11),
    overflow: 'hidden',
  },

  // HEADER
  header: {
    backgroundColor: '#61230F',
    minHeight: moderateScale(142),
    paddingHorizontal: moderateScale(30),
    paddingVertical: moderateScale(25),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  headerContent: {
    flex: 1,
    paddingRight: moderateScale(8),
  },

  headerLabel: {
    fontSize: fontSize(11),
    color: '#E8D5C7',
    letterSpacing: moderateScale(1.2),
    marginBottom: moderateScale(10),
  },

  headerTitle: {
    fontSize: fontSize(25),
    color: '#FFFFFF',
    marginBottom: moderateScale(5),
  },

  headerDescription: {
    fontSize: fontSize(13),
    color: '#E8D5C7',
    lineHeight: moderateScale(20),
  },

  closeButton: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(20),
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // BODY
  body: {
    paddingHorizontal: moderateScale(30),
    paddingTop: moderateScale(30),
    paddingBottom: moderateScale(25),
    alignItems: 'center',
  },

  successIconContainer: {
    width: moderateScale(68),
    height: moderateScale(68),
    borderRadius: moderateScale(35),
    backgroundColor: '#CFF7E8',
    borderWidth: moderateScale(3),
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(24),
  },

  successTitle: {
    fontSize: fontSize(18),
    color: '#242424',
    textAlign: 'center',
    marginBottom: moderateScale(10),
  },

  successDescription: {
    fontSize: fontSize(13),
    color: '#68615D',
    lineHeight: moderateScale(21),
    textAlign: 'center',
    marginBottom: moderateScale(25),
  },

  // DETAILS
  detailsContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE3DC',
    borderRadius: moderateScale(10),
    paddingHorizontal: moderateScale(17),
    marginBottom: moderateScale(24),
  },

  detailRow: {
    minHeight: moderateScale(48),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  detailLabel: {
    fontSize: fontSize(12),
    color: '#777777',
  },

  referenceId: {
    fontSize: fontSize(12),
    color: '#292929',
  },

  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E9',
    borderWidth: 1,
    borderColor: '#F4E6AD',
    borderRadius: moderateScale(20),
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(5),
    gap: moderateScale(5),
  },

  statusDot: {
    width: moderateScale(6),
    height: moderateScale(6),
    borderRadius: moderateScale(4),
    backgroundColor: '#D78B17',
  },

  statusText: {
    fontSize: fontSize(10),
    color: '#92530E',
  },

  // DONE BUTTON
  doneButton: {
    width: '100%',
    height: moderateScale(47),
    backgroundColor: '#61230F',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(7),
  },

  doneButtonText: {
    fontSize: fontSize(14),
    color: '#FFFFFF',
  },

  buttonPressed: {
    opacity: 0.8,
  },

}));


















// import React from 'react';

// import {
//   View,
//   Text,
//   Modal,
//   Pressable,
// } from 'react-native';

// import {Check, X} from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// const RegistrationSuccessModal = ({
//   visible,
//   referenceId,
//   onClose,
// }) => {
//   return (
//     <Modal
//       visible={visible}
//       transparent
//       animationType="fade"
//       statusBarTranslucent
//       onRequestClose={onClose}>

//       <View style={styles.overlay}>

//         <View style={styles.modalContainer}>

//           {/* HEADER */}

//           <View style={styles.header}>

//             <View style={styles.headerContent}>

//               <Text style={styles.headerLabel}>
//                 BRAHMIN COMMUNITY
//               </Text>

//               <Text style={styles.headerTitle}>
//                 Thank You!
//               </Text>

//               <Text style={styles.headerDescription}>
//                 Your membership application has been submitted.
//               </Text>

//             </View>

//             <Pressable
//               style={styles.closeButton}
//               onPress={onClose}
//               hitSlop={10}>

//               <X
//                 size={moderateScale(20)}
//                 color="#FFFFFF"
//               />

//             </Pressable>

//           </View>


//           {/* BODY */}

//           <View style={styles.body}>

//             {/* SUCCESS ICON */}

//             <View style={styles.successIconContainer}>

//               <Check
//                 size={moderateScale(37)}
//                 color="#087A55"
//                 strokeWidth={2.5}
//               />

//             </View>


//             {/* SUCCESS MESSAGE */}

//             <Text style={styles.successTitle}>
//               We've received your request
//             </Text>

//             <Text style={styles.successDescription}>
//               Thank you for applying to join the Brahmin Community.
//               Our committee will review your details and contact you
//               within 2–3 business days.
//             </Text>


//             {/* APPLICATION DETAILS */}

//             <View style={styles.detailsContainer}>

//               <View style={styles.detailRow}>

//                 <Text style={styles.detailLabel}>
//                   Reference ID
//                 </Text>

//                 <Text style={styles.referenceId}>
//                   {referenceId}
//                 </Text>

//               </View>

//               <View style={styles.divider} />

//               <View style={styles.detailRow}>

//                 <Text style={styles.detailLabel}>
//                   Application Status
//                 </Text>

//                 <View style={styles.statusBadge}>

//                   <View style={styles.statusDot} />

//                   <Text style={styles.statusText}>
//                     Under Review
//                   </Text>

//                 </View>

//               </View>

//             </View>


//             {/* DONE BUTTON */}

//             <Pressable
//               style={({pressed}) => [
//                 styles.doneButton,
//                 pressed && styles.buttonPressed,
//               ]}
//               onPress={onClose}>

//               <Text style={styles.doneButtonText}>
//                 Done
//               </Text>

//             </Pressable>

//           </View>

//         </View>

//       </View>

//     </Modal>
//   );
// };

// export default RegistrationSuccessModal;


// // ------------------------------------------
// // STYLES
// // ------------------------------------------

// const styles = StyleSheet.create(theme => ({

//   overlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.55)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(12),
//   },

//   modalContainer: {
//     width: '100%',
//     maxWidth: moderateScale(500),
//     backgroundColor: '#F8F4F0',
//     borderRadius: moderateScale(11),
//     overflow: 'hidden',
//   },

//   // HEADER

//   header: {
//     backgroundColor: '#61230F',
//     minHeight: moderateScale(142),
//     paddingHorizontal: moderateScale(30),
//     paddingVertical: moderateScale(25),
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },

//   headerContent: {
//     flex: 1,
//     paddingRight: moderateScale(8),
//   },

//   headerLabel: {
//     fontFamily: theme.typography.fontFamily.medium,
//     fontSize: fontSize(11),
//     color: '#E8D5C7',
//     letterSpacing: moderateScale(1.2),
//     marginBottom: moderateScale(10),
//   },

//   headerTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(25),
//     color: '#FFFFFF',
//     marginBottom: moderateScale(5),
//   },

//   headerDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(13),
//     color: '#E8D5C7',
//     lineHeight: moderateScale(20),
//   },

//   closeButton: {
//     width: moderateScale(38),
//     height: moderateScale(38),
//     borderRadius: moderateScale(20),
//     backgroundColor: 'rgba(255,255,255,0.15)',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   // BODY

//   body: {
//     paddingHorizontal: moderateScale(30),
//     paddingTop: moderateScale(30),
//     paddingBottom: moderateScale(25),
//     alignItems: 'center',
//   },

//   successIconContainer: {
//     width: moderateScale(68),
//     height: moderateScale(68),
//     borderRadius: moderateScale(35),
//     backgroundColor: '#CFF7E8',
//     borderWidth: moderateScale(3),
//     borderColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: moderateScale(24),
//   },

//   successTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(18),
//     color: '#242424',
//     textAlign: 'center',
//     marginBottom: moderateScale(10),
//   },

//   successDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(13),
//     color: '#68615D',
//     lineHeight: moderateScale(21),
//     textAlign: 'center',
//     marginBottom: moderateScale(25),
//   },

//   // DETAILS

//   detailsContainer: {
//     width: '100%',
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#EAE3DC',
//     borderRadius: moderateScale(10),
//     paddingHorizontal: moderateScale(17),
//     marginBottom: moderateScale(24),
//   },

//   detailRow: {
//     minHeight: moderateScale(48),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   detailLabel: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     color: '#777777',
//   },

//   referenceId: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(12),
//     color: '#292929',
//   },

//   divider: {
//     height: 1,
//     backgroundColor: '#EEEEEE',
//   },

//   statusBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFF9E9',
//     borderWidth: 1,
//     borderColor: '#F4E6AD',
//     borderRadius: moderateScale(20),
//     paddingHorizontal: moderateScale(10),
//     paddingVertical: moderateScale(5),
//     gap: moderateScale(5),
//   },

//   statusDot: {
//     width: moderateScale(6),
//     height: moderateScale(6),
//     borderRadius: moderateScale(4),
//     backgroundColor: '#D78B17',
//   },

//   statusText: {
//     fontFamily: theme.typography.fontFamily.medium,
//     fontSize: fontSize(10),
//     color: '#92530E',
//   },

//   // DONE BUTTON

//   doneButton: {
//     width: '100%',
//     height: moderateScale(47),
//     backgroundColor: '#61230F',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: moderateScale(7),
//   },

//   doneButtonText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     fontSize: fontSize(14),
//     color: '#FFFFFF',
//   },

//   buttonPressed: {
//     opacity: 0.8,
//   },

// }));