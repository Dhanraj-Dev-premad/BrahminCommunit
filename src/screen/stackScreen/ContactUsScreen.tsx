
import React, {useState} from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  Linking,
  Modal,
  ActivityIndicator,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {useForm, Controller} from 'react-hook-form';

import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

import {KeyboardStickyView} from 'react-native-keyboard-controller';

import {StyleSheet} from 'react-native-unistyles';

import {
  Phone,
  Mail,
  MapPin,
  ChevronRight,
  X,
} from 'lucide-react-native';

import ScreenHeader from '../../components/common/ScreenHeader';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

import {
  submitContactEnquiry,
} from '../../api/services/contactService';

const subjectOptions = [
  'General Enquiry',
  'Membership Enquiry',
  'Suggestions',
  'Event Information',
  'Other',
];

const subjectTranslationKeys = {
  'General Enquiry': 'contact.subjects.general',
  'Membership Enquiry': 'contact.subjects.membership',
  Suggestions: 'contact.subjects.suggestions',
  'Event Information': 'contact.subjects.event',
  Other: 'contact.subjects.other',
};

const ContactUsScreen = ({navigation}) => {
  const {t} = useTranslation();
  const fonts = useAppFonts();

  const [subjectModalVisible, setSubjectModalVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    reset,
    formState: {errors},
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      mobile: '',
      subject: '',
      message: '',
    },
    mode: 'onSubmit',
  });

  // Submit Contact Enquiry API
  const onSubmit = async data => {
    if (submitting) {
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.mobile.trim(),
        subject: data.subject,
        message: data.message.trim(),
      };

      console.log('Contact Enquiry Payload:', payload);

      const response = await submitContactEnquiry(payload);

      console.log('Contact Enquiry Response:', response);

      if (response?.status === true) {
        Alert.alert(
          t('contact.successTitle'),
          response.message || t('contact.successMessage'),
          [
            {
              text: t('common.ok'),
              onPress: () => reset(),
            },
          ],
        );
      } else {
        Alert.alert(
          t('common.error'),
          response?.message || t('common.error'),
        );
      }
    } catch (error) {
      console.log(
        'Contact Enquiry API Error:',
        error.response?.data || error.message,
      );

      const errorMessage =
        error.response?.data?.message ||
        t('common.error');

      Alert.alert(
        t('common.error'),
        errorMessage,
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Reusable Form Input
  const renderInput = ({
    name,
    placeholder,
    rules,
    keyboardType = 'default',
    multiline = false,
    maxLength,
  }) => (
    <View style={styles.inputWrapper}>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({field: {onChange, onBlur, value}}) => (
          <TextInput
            style={[
              styles.input,
              {fontFamily: fonts.regular},
              multiline && styles.messageInput,
              errors[name] && styles.inputError,
            ]}
            placeholder={placeholder}
            placeholderTextColor="#777777"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType={keyboardType}
            multiline={multiline}
            textAlignVertical={multiline ? 'top' : 'center'}
            maxLength={maxLength}
            autoCapitalize={name === 'email' ? 'none' : 'sentences'}
          />
        )}
      />

      {errors[name] && (
        <Text
          style={[
            styles.errorText,
            {fontFamily: fonts.regular},
          ]}>
          {errors[name].message}
        </Text>
      )}
    </View>
  );

  // Contact Information Item
  const ContactItem = ({Icon, title, value, onPress}) => (
    <Pressable
      style={styles.contactItem}
      onPress={onPress}>
      <View style={styles.contactIcon}>
        <Icon
          size={moderateScale(17)}
          color="#71301E"
        />
      </View>

      <View style={styles.contactTextContainer}>
        <Text
          style={[
            styles.contactTitle,
            {fontFamily: fonts.bold},
          ]}>
          {title}
        </Text>

        <Text
          style={[
            styles.contactValue,
            {fontFamily: fonts.regular},
          ]}>
          {value}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>

      {/* Reusable Header */}
      <ScreenHeader
        title={t('contact.title')}
        navigation={navigation}
      />

      {/* Keyboard Aware Scroll View */}
      <KeyboardAwareScrollView
        style={styles.keyboardScroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
        enableAutomaticScroll={true}
        extraScrollHeight={moderateScale(25)}
        extraHeight={moderateScale(100)}
        keyboardOpeningTime={0}>

        {/* Contact Banner */}
        <View style={styles.heroCard}>
          <Text
            style={[
              styles.eyebrow,
              {fontFamily: fonts.bold},
            ]}>
            {t('contact.eyebrow')}
          </Text>

          <Text
            style={[
              styles.heroTitle,
              {fontFamily: fonts.bold},
            ]}>
            {t('contact.heroTitle')}
          </Text>

          <Text
            style={[
              styles.heroDescription,
              {fontFamily: fonts.regular},
            ]}>
            {t('contact.heroDescription')}
          </Text>
        </View>

        {/* Contact Details */}
        <View style={styles.contactSection}>
          <Text
            style={[
              styles.sectionTitle,
              {fontFamily: fonts.bold},
            ]}>
            {t('contact.detailsTitle')}
          </Text>

          <Text
            style={[
              styles.sectionDescription,
              {fontFamily: fonts.regular},
            ]}>
            {t('contact.detailsDescription')}
          </Text>

          <View style={styles.contactCard}>
            <ContactItem
              Icon={Phone}
              title={t('contact.callUs')}
              value="+91 98765 43210"
              onPress={() =>
                Linking.openURL('tel:+919876543210')
              }
            />

            <ContactItem
              Icon={Mail}
              title={t('contact.emailUs')}
              value="info@brahminsamaj.org"
              onPress={() =>
                Linking.openURL('mailto:info@brahminsamaj.org')
              }
            />

            <ContactItem
              Icon={MapPin}
              title={t('contact.visitUs')}
              value="Jaipur, Rajasthan – 302001"
              onPress={() =>
                Linking.openURL(
                  'https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan',
                )
              }
            />
          </View>
        </View>

        {/* Contact Form */}
        <View style={styles.formCard}>
          <Text
            style={[
              styles.formTitle,
              {fontFamily: fonts.bold},
            ]}>
            {t('contact.formTitle')}
          </Text>

          <Text
            style={[
              styles.formDescription,
              {fontFamily: fonts.regular},
            ]}>
            {t('contact.formDescription')}
          </Text>

          {/* Name */}
          {renderInput({
            name: 'name',
            placeholder: t('contact.namePlaceholder'),
            rules: {
              required: t('contact.validation.nameRequired'),
              minLength: {
                value: 2,
                message: t('contact.validation.nameMinLength'),
              },
            },
            maxLength: 60,
          })}

          {/* Email */}
          {renderInput({
            name: 'email',
            placeholder: t('contact.emailPlaceholder'),
            keyboardType: 'email-address',
            rules: {
              required: t('contact.validation.emailRequired'),
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: t('contact.validation.emailInvalid'),
              },
            },
            maxLength: 100,
          })}

          {/* Mobile */}
          {renderInput({
            name: 'mobile',
            placeholder: t('contact.mobilePlaceholder'),
            keyboardType: 'phone-pad',
            rules: {
              pattern: {
                value: /^[0-9+\-\s]{10,15}$/,
                message: t('contact.validation.mobileInvalid'),
              },
            },
            maxLength: 15,
          })}

          {/* Subject Picker */}
          <View style={styles.inputWrapper}>
            <Controller
              control={control}
              name="subject"
              rules={{
                required: t('contact.validation.subjectRequired'),
              }}
              render={({field: {value}}) => (
                <Pressable
                  style={[
                    styles.subjectInput,
                    errors.subject && styles.inputError,
                  ]}
                  onPress={() => setSubjectModalVisible(true)}>

                  <Text
                    style={[
                      styles.subjectText,
                      {fontFamily: fonts.regular},
                      !value && styles.placeholderText,
                    ]}>
                    {value
                      ? t(subjectTranslationKeys[value])
                      : t('contact.subjectPlaceholder')}
                  </Text>

                  <ChevronRight
                    size={moderateScale(17)}
                    color="#71301E"
                  />
                </Pressable>
              )}
            />

            {errors.subject && (
              <Text
                style={[
                  styles.errorText,
                  {fontFamily: fonts.regular},
                ]}>
                {errors.subject.message}
              </Text>
            )}
          </View>

          {/* Message */}
          {renderInput({
            name: 'message',
            placeholder: t('contact.messagePlaceholder'),
            multiline: true,
            rules: {
              required: t('contact.validation.messageRequired'),
              minLength: {
                value: 10,
                message: t('contact.validation.messageMinLength'),
              },
            },
            maxLength: 1000,
          })}
        </View>

        {/* Extra Bottom Space */}
        <View style={styles.bottomSpace} />

        {/* Footer */}
        <View style={styles.footer}>
          <Text
            style={[
              styles.copyright,
              {fontFamily: fonts.regular},
            ]}>
            {t('contact.copyright')}
          </Text>

          <View style={styles.footerLinks}>
            <Pressable
              onPress={() => navigation.navigate('PrivacyPolicy')}>
              <Text
                style={[
                  styles.footerLink,
                  {fontFamily: fonts.semiBold},
                ]}>
                {t('contact.privacyPolicy')}
              </Text>
            </Pressable>

            <Text
              style={[
                styles.footerSeparator,
                {fontFamily: fonts.regular},
              ]}>
              ·
            </Text>

            <Pressable
              onPress={() => navigation.navigate('TermsOfUse')}>
              <Text
                style={[
                  styles.footerLink,
                  {fontFamily: fonts.semiBold},
                ]}>
                {t('contact.termsOfUse')}
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAwareScrollView>

      {/* Sticky Submit Button */}
      <KeyboardStickyView
        offset={{
          closed: 0,
          opened: 0,
        }}
        style={styles.stickyFooter}>

        <Pressable
          style={[
            styles.submitButton,
            submitting && styles.submitButtonDisabled,
          ]}
          disabled={submitting}
          onPress={handleSubmit(onSubmit)}>

          {submitting ? (
            <ActivityIndicator
              size="small"
              color="#FFFFFF"
            />
          ) : (
            <Text
              style={[
                styles.submitButtonText,
                {fontFamily: fonts.bold},
              ]}>
              {t('contact.sendMessage')}
            </Text>
          )}
        </Pressable>
      </KeyboardStickyView>

      {/* Subject Selection Modal */}
      <Modal
        visible={subjectModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setSubjectModalVisible(false)}>

        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text
                style={[
                  styles.modalTitle,
                  {fontFamily: fonts.bold},
                ]}>
                {t('contact.selectSubject')}
              </Text>

              <Pressable
                onPress={() => setSubjectModalVisible(false)}>
                <X
                  size={moderateScale(22)}
                  color="#71301E"
                />
              </Pressable>
            </View>

            {subjectOptions.map(option => (
              <Pressable
                key={option}
                style={styles.subjectOption}
                onPress={() => {
                  setValue('subject', option, {
                    shouldValidate: true,
                  });

                  setSubjectModalVisible(false);
                }}>
                <Text
                  style={[
                    styles.subjectOptionText,
                    {fontFamily: fonts.regular},
                  ]}>
                  {t(subjectTranslationKeys[option])}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ContactUsScreen;

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  keyboardScroll: {
    flex: 1,
  },

  scrollContent: {
    padding: spacing(2),
    paddingBottom: spacing(2),
  },

  heroCard: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: spacing(1.8),
    marginBottom: spacing(1.5),
  },

  eyebrow: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    fontSize: fontSize(9),
    letterSpacing: 1.5,
    marginBottom: spacing(0.7),
  },

  heroTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    fontSize: fontSize(25),
    marginBottom: spacing(0.5),
  },

  heroDescription: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(12),
    lineHeight: moderateScale(18),
    opacity: 0.8,
  },

  contactSection: {
    marginBottom: spacing(1.5),
  },

  sectionTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    fontSize: fontSize(18),
    marginBottom: spacing(1),
  },

  sectionDescription: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(12),
    lineHeight: moderateScale(18),
    opacity: 0.75,
    marginBottom: spacing(1.5),
  },

  contactCard: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: spacing(1.2),
    paddingVertical: spacing(0.7),
  },

  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(0.7),
    gap: spacing(1.2),
  },

  contactIcon: {
    width: moderateScale(30),
    height: moderateScale(30),
    backgroundColor: theme.colors.background,
    borderRadius: moderateScale(7),
    alignItems: 'center',
    justifyContent: 'center',
  },

  contactTextContainer: {
    flex: 1,
  },

  contactTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.text,
    fontSize: fontSize(12),
  },

  contactValue: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(11),
    opacity: 0.75,
    marginTop: spacing(0.3),
  },

  formCard: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: spacing(1.5),
  },

  formTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    fontSize: fontSize(17),
    marginBottom: spacing(0.8),
  },

  formDescription: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(11),
    lineHeight: moderateScale(17),
    opacity: 0.8,
    marginBottom: spacing(1.2),
  },

  inputWrapper: {
    marginBottom: spacing(1),
  },

  input: {
    fontFamily: theme.typography.fontFamily.regular,
    minHeight: moderateScale(39),
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: spacing(1.2),
    paddingVertical: spacing(0.8),
    color: '#30231D',
    fontSize: fontSize(12),
  },

  messageInput: {
    height: moderateScale(74),
    paddingTop: spacing(1),
  },

  inputError: {
    borderColor: '#D32F2F',
  },

  errorText: {
    fontFamily: theme.typography.fontFamily.regular,
    color: '#D32F2F',
    fontSize: fontSize(10),
    marginTop: spacing(0.5),
  },

  subjectInput: {
    minHeight: moderateScale(39),
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: spacing(1.2),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  subjectText: {
    fontFamily: theme.typography.fontFamily.regular,
    color: '#30231D',
    fontSize: fontSize(12),
  },

  placeholderText: {
    color: '#777777',
  },

  stickyFooter: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: spacing(2),
    paddingTop: spacing(1),
    paddingBottom: spacing(1),
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },

  submitButton: {
    height: moderateScale(42),
    backgroundColor: '#61230F',
    alignItems: 'center',
    justifyContent: 'center',
  },

  submitButtonDisabled: {
    opacity: 0.6,
  },

  submitButtonText: {
    fontFamily: theme.typography.fontFamily.bold,
    color: '#FFFFFF',
    fontSize: fontSize(12),
  },

  bottomSpace: {
    height: spacing(1),
  },

  footer: {
    paddingTop: spacing(1),
    paddingBottom: spacing(1),
  },

  copyright: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(9),
    opacity: 0.75,
    marginBottom: spacing(0.8),
  },

  footerLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1),
  },

  footerLink: {
    fontFamily: theme.typography.fontFamily.semiBold,
    color: theme.colors.primary,
    fontSize: fontSize(10),
  },

  footerSeparator: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  modalCard: {
    backgroundColor: theme.colors.card,
    padding: spacing(2),
    borderTopLeftRadius: moderateScale(16),
    borderTopRightRadius: moderateScale(16),
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing(1.5),
  },

  modalTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    fontSize: fontSize(17),
  },

  subjectOption: {
    paddingVertical: spacing(1.5),
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },

  subjectOptionText: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(14),
  },
}));

















// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   ScrollView,
//   Pressable,
//   Alert,
//   Linking,
//   Modal,
// } from 'react-native';

// import {useTranslation} from 'react-i18next';

// import {useForm, Controller} from 'react-hook-form';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   Phone,
//   Mail,
//   MapPin,
//   ChevronRight,
//   X,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// const subjectOptions = [
//   'General Enquiry',
//   'Membership Enquiry',
//   'Suggestions',
//   'Event Information',
//   'Other',
// ];

// const subjectTranslationKeys = {
//   'General Enquiry': 'contact.subjects.general',
//   'Membership Enquiry': 'contact.subjects.membership',
//   Suggestions: 'contact.subjects.suggestions',
//   'Event Information': 'contact.subjects.event',
//   Other: 'contact.subjects.other',
// };

// const ContactUsScreen = ({navigation}) => {
//   const {t} = useTranslation();
//   const fonts = useAppFonts();

//   const [subjectModalVisible, setSubjectModalVisible] = useState(false);

//   const {
//     control,
//     handleSubmit,
//     setValue,
//     watch,
//     reset,
//     formState: {errors},
//   } = useForm({
//     defaultValues: {
//       name: '',
//       email: '',
//       mobile: '',
//       subject: '',
//       message: '',
//     },
//     mode: 'onSubmit',
//   });

//   const selectedSubject = watch('subject');

//   // Submit Form
//   const onSubmit = data => {
//     Alert.alert(
//       t('contact.successTitle'),
//       t('contact.successMessage'),
//       [
//         {
//           text: t('common.ok'),
//           onPress: () => reset(),
//         },
//       ],
//     );

//     // Connect your backend or email service here.
//     console.log('Contact Form Data:', data);
//   };

//   // Reusable Form Input
//   const renderInput = ({
//     name,
//     placeholder,
//     rules,
//     keyboardType = 'default',
//     multiline = false,
//     maxLength,
//   }) => (
//     <View style={styles.inputWrapper}>
//       <Controller
//         control={control}
//         name={name}
//         rules={rules}
//         render={({field: {onChange, onBlur, value}}) => (
//           <TextInput
//             style={[
//               styles.input,
//               {fontFamily: fonts.regular},
//               multiline && styles.messageInput,
//               errors[name] && styles.inputError,
//             ]}
//             placeholder={placeholder}
//             placeholderTextColor="#777777"
//             value={value}
//             onChangeText={onChange}
//             onBlur={onBlur}
//             keyboardType={keyboardType}
//             multiline={multiline}
//             textAlignVertical={multiline ? 'top' : 'center'}
//             maxLength={maxLength}
//             autoCapitalize={name === 'email' ? 'none' : 'sentences'}
//           />
//         )}
//       />

//       {errors[name] && (
//         <Text
//           style={[
//             styles.errorText,
//             {fontFamily: fonts.regular},
//           ]}>
//           {errors[name].message}
//         </Text>
//       )}
//     </View>
//   );

//   // Contact Information Item
//   const ContactItem = ({Icon, title, value, onPress}) => (
//     <Pressable
//       style={styles.contactItem}
//       onPress={onPress}>
//       <View style={styles.contactIcon}>
//         <Icon
//           size={moderateScale(17)}
//           color="#71301E"
//         />
//       </View>

//       <View style={styles.contactTextContainer}>
//         <Text
//           style={[
//             styles.contactTitle,
//             {fontFamily: fonts.bold},
//           ]}>
//           {title}
//         </Text>

//         <Text
//           style={[
//             styles.contactValue,
//             {fontFamily: fonts.regular},
//           ]}>
//           {value}
//         </Text>
//       </View>
//     </Pressable>
//   );

//   return (
//     <View style={styles.container}>

//       {/* Reusable Header */}
//       <ScreenHeader
//         title={t('contact.title')}
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="handled"
//         contentContainerStyle={styles.scrollContent}>

//         {/* Contact Banner */}
//         <View style={styles.heroCard}>
//           <Text
//             style={[
//               styles.eyebrow,
//               {fontFamily: fonts.bold},
//             ]}>
//             {t('contact.eyebrow')}
//           </Text>

//           <Text
//             style={[
//               styles.heroTitle,
//               {fontFamily: fonts.bold},
//             ]}>
//             {t('contact.heroTitle')}
//           </Text>

//           <Text
//             style={[
//               styles.heroDescription,
//               {fontFamily: fonts.regular},
//             ]}>
//             {t('contact.heroDescription')}
//           </Text>
//         </View>

//         {/* Contact Details */}
//         <View style={styles.contactSection}>
//           <Text
//             style={[
//               styles.sectionTitle,
//               {fontFamily: fonts.bold},
//             ]}>
//             {t('contact.detailsTitle')}
//           </Text>

//           <Text
//             style={[
//               styles.sectionDescription,
//               {fontFamily: fonts.regular},
//             ]}>
//             {t('contact.detailsDescription')}
//           </Text>

//           <View style={styles.contactCard}>
//             <ContactItem
//               Icon={Phone}
//               title={t('contact.callUs')}
//               value="+91 98765 43210"
//               onPress={() =>
//                 Linking.openURL('tel:+919876543210')
//               }
//             />

//             <ContactItem
//               Icon={Mail}
//               title={t('contact.emailUs')}
//               value="info@brahminsamaj.org"
//               onPress={() =>
//                 Linking.openURL('mailto:info@brahminsamaj.org')
//               }
//             />

//             <ContactItem
//               Icon={MapPin}
//               title={t('contact.visitUs')}
//               value="Jaipur, Rajasthan – 302001"
//               onPress={() =>
//                 Linking.openURL(
//                   'https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan',
//                 )
//               }
//             />
//           </View>
//         </View>

//         {/* Contact Form */}
//         <View style={styles.formCard}>
//           <Text
//             style={[
//               styles.formTitle,
//               {fontFamily: fonts.bold},
//             ]}>
//             {t('contact.formTitle')}
//           </Text>

//           <Text
//             style={[
//               styles.formDescription,
//               {fontFamily: fonts.regular},
//             ]}>
//             {t('contact.formDescription')}
//           </Text>

//           {/* Name */}
//           {renderInput({
//             name: 'name',
//             placeholder: t('contact.namePlaceholder'),
//             rules: {
//               required: t('contact.validation.nameRequired'),
//               minLength: {
//                 value: 2,
//                 message: t('contact.validation.nameMinLength'),
//               },
//             },
//             maxLength: 60,
//           })}

//           {/* Email */}
//           {renderInput({
//             name: 'email',
//             placeholder: t('contact.emailPlaceholder'),
//             keyboardType: 'email-address',
//             rules: {
//               required: t('contact.validation.emailRequired'),
//               pattern: {
//                 value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                 message: t('contact.validation.emailInvalid'),
//               },
//             },
//             maxLength: 100,
//           })}

//           {/* Mobile */}
//           {renderInput({
//             name: 'mobile',
//             placeholder: t('contact.mobilePlaceholder'),
//             keyboardType: 'phone-pad',
//             rules: {
//               pattern: {
//                 value: /^[0-9+\-\s]{10,15}$/,
//                 message: t('contact.validation.mobileInvalid'),
//               },
//             },
//             maxLength: 15,
//           })}

//           {/* Subject Picker */}
//           <View style={styles.inputWrapper}>
//             <Controller
//               control={control}
//               name="subject"
//               rules={{
//                 required: t('contact.validation.subjectRequired'),
//               }}
//               render={({field: {value}}) => (
//                 <Pressable
//                   style={[
//                     styles.subjectInput,
//                     errors.subject && styles.inputError,
//                   ]}
//                   onPress={() => setSubjectModalVisible(true)}>
//                   <Text
//                     style={[
//                       styles.subjectText,
//                       {fontFamily: fonts.regular},
//                       !value && styles.placeholderText,
//                     ]}>
//                     {value
//                       ? t(subjectTranslationKeys[value])
//                       : t('contact.subjectPlaceholder')}
//                   </Text>

//                   <ChevronRight
//                     size={moderateScale(17)}
//                     color="#71301E"
//                   />
//                 </Pressable>
//               )}
//             />

//             {errors.subject && (
//               <Text
//                 style={[
//                   styles.errorText,
//                   {fontFamily: fonts.regular},
//                 ]}>
//                 {errors.subject.message}
//               </Text>
//             )}
//           </View>

//           {/* Message */}
//           {renderInput({
//             name: 'message',
//             placeholder: t('contact.messagePlaceholder'),
//             multiline: true,
//             rules: {
//               required: t('contact.validation.messageRequired'),
//               minLength: {
//                 value: 10,
//                 message: t('contact.validation.messageMinLength'),
//               },
//             },
//             maxLength: 1000,
//           })}

//           {/* Submit Button */}
//           <Pressable
//             style={styles.submitButton}
//             onPress={handleSubmit(onSubmit)}>
//             <Text
//               style={[
//                 styles.submitButtonText,
//                 {fontFamily: fonts.bold},
//               ]}>
//               {t('contact.sendMessage')}
//             </Text>
//           </Pressable>
//         </View>

//         {/* Footer */}
//         <View style={styles.footer}>
//           <Text
//             style={[
//               styles.copyright,
//               {fontFamily: fonts.regular},
//             ]}>
//             {t('contact.copyright')}
//           </Text>

//           <View style={styles.footerLinks}>
//             <Pressable
//               onPress={() => navigation.navigate('PrivacyPolicy')}>
//               <Text
//                 style={[
//                   styles.footerLink,
//                   {fontFamily: fonts.semiBold},
//                 ]}>
//                 {t('contact.privacyPolicy')}
//               </Text>
//             </Pressable>

//             <Text
//               style={[
//                 styles.footerSeparator,
//                 {fontFamily: fonts.regular},
//               ]}>
//               ·
//             </Text>

//             <Pressable
//               onPress={() => navigation.navigate('TermsOfUse')}>
//               <Text
//                 style={[
//                   styles.footerLink,
//                   {fontFamily: fonts.semiBold},
//                 ]}>
//                 {t('contact.termsOfUse')}
//               </Text>
//             </Pressable>
//           </View>
//         </View>
//       </ScrollView>

//       {/* Subject Selection Modal */}
//       <Modal
//         visible={subjectModalVisible}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setSubjectModalVisible(false)}>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalCard}>
//             <View style={styles.modalHeader}>
//               <Text
//                 style={[
//                   styles.modalTitle,
//                   {fontFamily: fonts.bold},
//                 ]}>
//                 {t('contact.selectSubject')}
//               </Text>

//               <Pressable
//                 onPress={() => setSubjectModalVisible(false)}>
//                 <X
//                   size={moderateScale(22)}
//                   color="#71301E"
//                 />
//               </Pressable>
//             </View>

//             {subjectOptions.map(option => (
//               <Pressable
//                 key={option}
//                 style={styles.subjectOption}
//                 onPress={() => {
//                   setValue('subject', option, {
//                     shouldValidate: true,
//                   });

//                   setSubjectModalVisible(false);
//                 }}>
//                 <Text
//                   style={[
//                     styles.subjectOptionText,
//                     {fontFamily: fonts.regular},
//                   ]}>
//                   {t(subjectTranslationKeys[option])}
//                 </Text>
//               </Pressable>
//             ))}
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// export default ContactUsScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   scrollContent: {
//     padding: spacing(2),
//     paddingBottom: spacing(3),
//   },

//   heroCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.8),
//     marginBottom: spacing(1.5),
//   },

//   eyebrow: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(9),
//     letterSpacing: 1.5,
//     marginBottom: spacing(0.7),
//   },

//   heroTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(25),
//     marginBottom: spacing(0.5),
//   },

//   heroDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(18),
//     opacity: 0.8,
//   },

//   contactSection: {
//     marginBottom: spacing(1.5),
//   },

//   sectionTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(18),
//     marginBottom: spacing(1),
//   },

//   sectionDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(18),
//     opacity: 0.75,
//     marginBottom: spacing(1.5),
//   },

//   contactCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1.2),
//     paddingVertical: spacing(0.7),
//   },

//   contactItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: spacing(0.7),
//     gap: spacing(1.2),
//   },

//   contactIcon: {
//     width: moderateScale(30),
//     height: moderateScale(30),
//     backgroundColor: theme.colors.background,
//     borderRadius: moderateScale(7),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   contactTextContainer: {
//     flex: 1,
//   },

//   contactTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//   },

//   contactValue: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     opacity: 0.75,
//     marginTop: spacing(0.3),
//   },

//   formCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.5),
//   },

//   formTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(17),
//     marginBottom: spacing(0.8),
//   },

//   formDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     lineHeight: moderateScale(17),
//     opacity: 0.8,
//     marginBottom: spacing(1.2),
//   },

//   inputWrapper: {
//     marginBottom: spacing(1),
//   },

//   input: {
//     fontFamily: theme.typography.fontFamily.regular,
//     minHeight: moderateScale(39),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1.2),
//     paddingVertical: spacing(0.8),
//     color: '#30231D',
//     fontSize: fontSize(12),
//   },

//   messageInput: {
//     height: moderateScale(74),
//     paddingTop: spacing(1),
//   },

//   inputError: {
//     borderColor: '#D32F2F',
//   },

//   errorText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: '#D32F2F',
//     fontSize: fontSize(10),
//     marginTop: spacing(0.5),
//   },

//   subjectInput: {
//     minHeight: moderateScale(39),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1.2),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   subjectText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: '#30231D',
//     fontSize: fontSize(12),
//   },

//   placeholderText: {
//     color: '#777777',
//   },

//   submitButton: {
//     height: moderateScale(40),
//     backgroundColor: '#61230F',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: spacing(0.2),
//   },

//   submitButtonText: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: '#FFFFFF',
//     fontSize: fontSize(12),
//   },

//   footer: {
//     paddingTop: spacing(2),
//   },

//   copyright: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(9),
//     opacity: 0.75,
//     marginBottom: spacing(0.8),
//   },

//   footerLinks: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1),
//   },

//   footerLink: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: theme.colors.primary,
//     fontSize: fontSize(10),
//   },

//   footerSeparator: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//   },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'flex-end',
//   },

//   modalCard: {
//     backgroundColor: theme.colors.card,
//     padding: spacing(2),
//     borderTopLeftRadius: moderateScale(16),
//     borderTopRightRadius: moderateScale(16),
//   },

//   modalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: spacing(1.5),
//   },

//   modalTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(17),
//   },

//   subjectOption: {
//     paddingVertical: spacing(1.5),
//     borderBottomWidth: 1,
//     borderBottomColor: theme.colors.border,
//   },

//   subjectOptionText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//   },
// }));

// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   ScrollView,
//   Pressable,
//   Alert,
//   Linking,
//   Modal,
// } from 'react-native';

// import {useForm, Controller} from 'react-hook-form';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   Phone,
//   Mail,
//   MapPin,
//   ChevronRight,
//   X,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const subjectOptions = [
//   'General Enquiry',
//   'Membership Enquiry',
//   'Suggestions',
//   'Event Information',
//   'Other',
// ];

// const ContactUsScreen = ({navigation}) => {
//   const [subjectModalVisible, setSubjectModalVisible] = useState(false);

//   const {
//     control,
//     handleSubmit,
//     setValue,
//     watch,
//     reset,
//     formState: {errors},
//   } = useForm({
//     defaultValues: {
//       name: '',
//       email: '',
//       mobile: '',
//       subject: '',
//       message: '',
//     },
//     mode: 'onSubmit',
//   });

//   const selectedSubject = watch('subject');

//   // Submit Form
//   const onSubmit = data => {
//     Alert.alert(
//       'Message Submitted',
//       'Thank you for contacting Brahmin Community. Our team will get back to you soon.',
//       [
//         {
//           text: 'OK',
//           onPress: () => reset(),
//         },
//       ],
//     );

//     // Connect your backend or email service here.
//     console.log('Contact Form Data:', data);
//   };

//   // Reusable Form Input
//   const renderInput = ({
//     name,
//     placeholder,
//     rules,
//     keyboardType = 'default',
//     multiline = false,
//     maxLength,
//   }) => (
//     <View style={styles.inputWrapper}>
//       <Controller
//         control={control}
//         name={name}
//         rules={rules}
//         render={({field: {onChange, onBlur, value}}) => (
//           <TextInput
//             style={[
//               styles.input,
//               multiline && styles.messageInput,
//               errors[name] && styles.inputError,
//             ]}
//             placeholder={placeholder}
//             placeholderTextColor="#777777"
//             value={value}
//             onChangeText={onChange}
//             onBlur={onBlur}
//             keyboardType={keyboardType}
//             multiline={multiline}
//             textAlignVertical={multiline ? 'top' : 'center'}
//             maxLength={maxLength}
//             autoCapitalize={name === 'email' ? 'none' : 'sentences'}
//           />
//         )}
//       />

//       {errors[name] && (
//         <Text style={styles.errorText}>
//           {errors[name].message}
//         </Text>
//       )}
//     </View>
//   );

//   // Contact Information Item
//   const ContactItem = ({Icon, title, value, onPress}) => (
//     <Pressable
//       style={styles.contactItem}
//       onPress={onPress}>
//       <View style={styles.contactIcon}>
//         <Icon
//           size={moderateScale(17)}
//           color="#71301E"
//         />
//       </View>

//       <View style={styles.contactTextContainer}>
//         <Text style={styles.contactTitle}>
//           {title}
//         </Text>

//         <Text style={styles.contactValue}>
//           {value}
//         </Text>
//       </View>
//     </Pressable>
//   );

//   return (
//     <View style={styles.container}>
//       {/* Reusable Header */}
//       <ScreenHeader
//         title="Contact Us"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="handled"
//         contentContainerStyle={styles.scrollContent}>

//         {/* Contact Banner */}
//         <View style={styles.heroCard}>
//           <Text style={styles.eyebrow}>
//             GET IN TOUCH
//           </Text>

//           <Text style={styles.heroTitle}>
//             Contact Us
//           </Text>

//           <Text style={styles.heroDescription}>
//             Get in touch with our team for questions,
//             suggestions or membership enquiries.
//           </Text>
//         </View>

//         {/* Contact Details */}
//         <View style={styles.contactSection}>
//           <Text style={styles.sectionTitle}>
//             Contact Details
//           </Text>

//           <Text style={styles.sectionDescription}>
//             Have a query, suggestion, or wish to join the
//             community? We're here to help you.
//           </Text>

//           <View style={styles.contactCard}>
//             <ContactItem
//               Icon={Phone}
//               title="Call Us"
//               value="+91 98765 43210"
//               onPress={() =>
//                 Linking.openURL('tel:+919876543210')
//               }
//             />

//             <ContactItem
//               Icon={Mail}
//               title="Email Us"
//               value="info@brahminsamaj.org"
//               onPress={() =>
//                 Linking.openURL('mailto:info@brahminsamaj.org')
//               }
//             />

//             <ContactItem
//               Icon={MapPin}
//               title="Visit Us"
//               value="Jaipur, Rajasthan – 302001"
//               onPress={() =>
//                 Linking.openURL(
//                   'https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan',
//                 )
//               }
//             />
//           </View>
//         </View>

//         {/* Contact Form */}
//         <View style={styles.formCard}>
//           <Text style={styles.formTitle}>
//             Send Us a Message
//           </Text>

//           <Text style={styles.formDescription}>
//             Fill in the details below and our team will get
//             back to you soon.
//           </Text>

//           {/* Name */}
//           {renderInput({
//             name: 'name',
//             placeholder: 'Your Name *',
//             rules: {
//               required: 'Please enter your name.',
//               minLength: {
//                 value: 2,
//                 message: 'Name must contain at least 2 characters.',
//               },
//             },
//             maxLength: 60,
//           })}

//           {/* Email */}
//           {renderInput({
//             name: 'email',
//             placeholder: 'Your Email *',
//             keyboardType: 'email-address',
//             rules: {
//               required: 'Please enter your email.',
//               pattern: {
//                 value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                 message: 'Please enter a valid email address.',
//               },
//             },
//             maxLength: 100,
//           })}

//           {/* Mobile */}
//           {renderInput({
//             name: 'mobile',
//             placeholder: 'Your Mobile Number',
//             keyboardType: 'phone-pad',
//             rules: {
//               pattern: {
//                 value: /^[0-9+\-\s]{10,15}$/,
//                 message: 'Please enter a valid mobile number.',
//               },
//             },
//             maxLength: 15,
//           })}

//           {/* Subject Picker */}
//           <View style={styles.inputWrapper}>
//             <Controller
//               control={control}
//               name="subject"
//               rules={{
//                 required: 'Please select a subject.',
//               }}
//               render={({field: {value}}) => (
//                 <Pressable
//                   style={[
//                     styles.subjectInput,
//                     errors.subject && styles.inputError,
//                   ]}
//                   onPress={() => setSubjectModalVisible(true)}>
//                   <Text
//                     style={[
//                       styles.subjectText,
//                       !value && styles.placeholderText,
//                     ]}>
//                     {value || 'Subject *'}
//                   </Text>

//                   <ChevronRight
//                     size={moderateScale(17)}
//                     color="#71301E"
//                   />
//                 </Pressable>
//               )}
//             />

//             {errors.subject && (
//               <Text style={styles.errorText}>
//                 {errors.subject.message}
//               </Text>
//             )}
//           </View>

//           {/* Message */}
//           {renderInput({
//             name: 'message',
//             placeholder: 'Your Message *',
//             multiline: true,
//             rules: {
//               required: 'Please enter your message.',
//               minLength: {
//                 value: 10,
//                 message: 'Message must contain at least 10 characters.',
//               },
//             },
//             maxLength: 1000,
//           })}

//           {/* Submit Button */}
//           <Pressable
//             style={styles.submitButton}
//             onPress={handleSubmit(onSubmit)}>
//             <Text style={styles.submitButtonText}>
//               Send Message
//             </Text>
//           </Pressable>
//         </View>

//         {/* Footer */}
//         <View style={styles.footer}>
//           <Text style={styles.copyright}>
//             © 2026 Brahmin Community. All Rights Reserved.
//           </Text>

//           <View style={styles.footerLinks}>
//             <Pressable
//               onPress={() => navigation.navigate('PrivacyPolicy')}>
//               <Text style={styles.footerLink}>
//                 Privacy Policy
//               </Text>
//             </Pressable>

//             <Text style={styles.footerSeparator}>
//               ·
//             </Text>

//             <Pressable
//               onPress={() => navigation.navigate('TermsOfUse')}>
//               <Text style={styles.footerLink}>
//                 Terms of Use
//               </Text>
//             </Pressable>
//           </View>
//         </View>
//       </ScrollView>

//       {/* Subject Selection Modal */}
//       <Modal
//         visible={subjectModalVisible}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setSubjectModalVisible(false)}>
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalCard}>
//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>
//                 Select Subject
//               </Text>

//               <Pressable
//                 onPress={() => setSubjectModalVisible(false)}>
//                 <X
//                   size={moderateScale(22)}
//                   color="#71301E"
//                 />
//               </Pressable>
//             </View>

//             {subjectOptions.map(option => (
//               <Pressable
//                 key={option}
//                 style={styles.subjectOption}
//                 onPress={() => {
//                   setValue('subject', option, {
//                     shouldValidate: true,
//                   });

//                   setSubjectModalVisible(false);
//                 }}>
//                 <Text style={styles.subjectOptionText}>
//                   {option}
//                 </Text>
//               </Pressable>
//             ))}
//           </View>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// export default ContactUsScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   scrollContent: {
//     padding: spacing(2),
//     paddingBottom: spacing(3),
//   },

//   heroCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.8),
//     marginBottom: spacing(1.5),
//   },

//   eyebrow: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(9),
//     letterSpacing: 1.5,
//     marginBottom: spacing(0.7),
//   },

//   heroTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(25),
//     marginBottom: spacing(0.5),
//   },

//   heroDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(18),
//     opacity: 0.8,
//   },

//   contactSection: {
//     marginBottom: spacing(1.5),
//   },

//   sectionTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(18),
//     marginBottom: spacing(1),
//   },

//   sectionDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(18),
//     opacity: 0.75,
//     marginBottom: spacing(1.5),
//   },

//   contactCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1.2),
//     paddingVertical: spacing(0.7),
//   },

//   contactItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: spacing(0.7),
//     gap: spacing(1.2),
//   },

//   contactIcon: {
//     width: moderateScale(30),
//     height: moderateScale(30),
//     backgroundColor: theme.colors.background,
//     borderRadius: moderateScale(7),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   contactTextContainer: {
//     flex: 1,
//   },

//   contactTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//   },

//   contactValue: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     opacity: 0.75,
//     marginTop: spacing(0.3),
//   },

//   formCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.5),
//   },

//   formTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(17),
//     marginBottom: spacing(0.8),
//   },

//   formDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     lineHeight: moderateScale(17),
//     opacity: 0.8,
//     marginBottom: spacing(1.2),
//   },

//   inputWrapper: {
//     marginBottom: spacing(1),
//   },

//   input: {
//     fontFamily: theme.typography.fontFamily.regular,
//     minHeight: moderateScale(39),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1.2),
//     paddingVertical: spacing(0.8),
//     color: '#30231D',
//     fontSize: fontSize(12),
//   },

//   messageInput: {
//     height: moderateScale(74),
//     paddingTop: spacing(1),
//   },

//   inputError: {
//     borderColor: '#D32F2F',
//   },

//   errorText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: '#D32F2F',
//     fontSize: fontSize(10),
//     marginTop: spacing(0.5),
//   },

//   subjectInput: {
//     minHeight: moderateScale(39),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1.2),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   subjectText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: '#30231D',
//     fontSize: fontSize(12),
//   },

//   placeholderText: {
//     color: '#777777',
//   },

//   submitButton: {
//     height: moderateScale(40),
//     backgroundColor: '#61230F',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: spacing(0.2),
//   },

//   submitButtonText: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: '#FFFFFF',
//     fontSize: fontSize(12),
//   },

//   footer: {
//     paddingTop: spacing(2),
//   },

//   copyright: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(9),
//     opacity: 0.75,
//     marginBottom: spacing(0.8),
//   },

//   footerLinks: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1),
//   },

//   footerLink: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: theme.colors.primary,
//     fontSize: fontSize(10),
//   },

//   footerSeparator: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//   },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'flex-end',
//   },

//   modalCard: {
//     backgroundColor: theme.colors.card,
//     padding: spacing(2),
//     borderTopLeftRadius: moderateScale(16),
//     borderTopRightRadius: moderateScale(16),
//   },

//   modalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: spacing(1.5),
//   },

//   modalTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.primary,
//     fontSize: fontSize(17),
//   },

//   subjectOption: {
//     paddingVertical: spacing(1.5),
//     borderBottomWidth: 1,
//     borderBottomColor: theme.colors.border,
//   },

//   subjectOptionText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//   },
// }));

















// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   ScrollView,
//   Pressable,
//   Alert,
//   Linking,
//   Modal,
// } from 'react-native';

// import {useForm, Controller} from 'react-hook-form';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   Phone,
//   Mail,
//   MapPin,
//   ChevronRight,
//   X,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const subjectOptions = [
//   'General Enquiry',
//   'Membership Enquiry',
//   'Suggestions',
//   'Event Information',
//   'Other',
// ];

// const ContactUsScreen = ({navigation}) => {

//   const [subjectModalVisible, setSubjectModalVisible] = useState(false);

//   const {
//     control,
//     handleSubmit,
//     setValue,
//     watch,
//     reset,
//     formState: {errors},
//   } = useForm({
//     defaultValues: {
//       name: '',
//       email: '',
//       mobile: '',
//       subject: '',
//       message: '',
//     },
//     mode: 'onSubmit',
//   });

//   const selectedSubject = watch('subject');

//   // Submit Form
//   const onSubmit = data => {
//     Alert.alert(
//       'Message Submitted',
//       'Thank you for contacting Brahmin Community. Our team will get back to you soon.',
//       [
//         {
//           text: 'OK',
//           onPress: () => reset(),
//         },
//       ],
//     );

//     // Connect your backend or email service here.
//     console.log('Contact Form Data:', data);
//   };

//   // Reusable Form Input
//   const renderInput = ({
//     name,
//     placeholder,
//     rules,
//     keyboardType = 'default',
//     multiline = false,
//     maxLength,
//   }) => (
//     <View style={styles.inputWrapper}>
//       <Controller
//         control={control}
//         name={name}
//         rules={rules}
//         render={({field: {onChange, onBlur, value}}) => (
//           <TextInput
//             style={[
//               styles.input,
//               multiline && styles.messageInput,
//               errors[name] && styles.inputError,
//             ]}
//             placeholder={placeholder}
//             placeholderTextColor="#777777"
//             value={value}
//             onChangeText={onChange}
//             onBlur={onBlur}
//             keyboardType={keyboardType}
//             multiline={multiline}
//             textAlignVertical={multiline ? 'top' : 'center'}
//             maxLength={maxLength}
//             autoCapitalize={name === 'email' ? 'none' : 'sentences'}
//           />
//         )}
//       />

//       {errors[name] && (
//         <Text style={styles.errorText}>
//           {errors[name].message}
//         </Text>
//       )}
//     </View>
//   );

//   // Contact Information Item
//   const ContactItem = ({Icon, title, value, onPress}) => (
//     <Pressable
//       style={styles.contactItem}
//       onPress={onPress}
//     >
//       <View style={styles.contactIcon}>
//         <Icon
//           size={moderateScale(17)}
//           color="#71301E"
//         />
//       </View>

//       <View style={styles.contactTextContainer}>
//         <Text style={styles.contactTitle}>
//           {title}
//         </Text>

//         <Text style={styles.contactValue}>
//           {value}
//         </Text>
//       </View>
//     </Pressable>
//   );

//   return (
//     <View style={styles.container}>

//       {/* Reusable Header */}
//       <ScreenHeader
//         title="Contact Us"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="handled"
//         contentContainerStyle={styles.scrollContent}
//       >

//         {/* Contact Banner */}
//         <View style={styles.heroCard}>

//           <Text style={styles.eyebrow}>
//             GET IN TOUCH
//           </Text>

//           <Text style={styles.heroTitle}>
//             Contact Us
//           </Text>

//           <Text style={styles.heroDescription}>
//             Get in touch with our team for questions,
//             suggestions or membership enquiries.
//           </Text>

//         </View>

//         {/* Contact Details */}
//         <View style={styles.contactSection}>

//           <Text style={styles.sectionTitle}>
//             Contact Details
//           </Text>

//           <Text style={styles.sectionDescription}>
//             Have a query, suggestion, or wish to join the
//             community? We're here to help you.
//           </Text>

//           <View style={styles.contactCard}>

//             <ContactItem
//               Icon={Phone}
//               title="Call Us"
//               value="+91 98765 43210"
//               onPress={() =>
//                 Linking.openURL('tel:+919876543210')
//               }
//             />

//             <ContactItem
//               Icon={Mail}
//               title="Email Us"
//               value="info@brahminsamaj.org"
//               onPress={() =>
//                 Linking.openURL('mailto:info@brahminsamaj.org')
//               }
//             />

//             <ContactItem
//               Icon={MapPin}
//               title="Visit Us"
//               value="Jaipur, Rajasthan – 302001"
//               onPress={() =>
//                 Linking.openURL(
//                   'https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan',
//                 )
//               }
//             />

//           </View>
//         </View>

//         {/* Contact Form */}
//         <View style={styles.formCard}>

//           <Text style={styles.formTitle}>
//             Send Us a Message
//           </Text>

//           <Text style={styles.formDescription}>
//             Fill in the details below and our team will get
//             back to you soon.
//           </Text>

//           {/* Name */}
//           {renderInput({
//             name: 'name',
//             placeholder: 'Your Name *',
//             rules: {
//               required: 'Please enter your name.',
//               minLength: {
//                 value: 2,
//                 message: 'Name must contain at least 2 characters.',
//               },
//             },
//             maxLength: 60,
//           })}

//           {/* Email */}
//           {renderInput({
//             name: 'email',
//             placeholder: 'Your Email *',
//             keyboardType: 'email-address',
//             rules: {
//               required: 'Please enter your email.',
//               pattern: {
//                 value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                 message: 'Please enter a valid email address.',
//               },
//             },
//             maxLength: 100,
//           })}

//           {/* Mobile */}
//           {renderInput({
//             name: 'mobile',
//             placeholder: 'Your Mobile Number',
//             keyboardType: 'phone-pad',
//             rules: {
//               pattern: {
//                 value: /^[0-9+\-\s]{10,15}$/,
//                 message: 'Please enter a valid mobile number.',
//               },
//             },
//             maxLength: 15,
//           })}

//           {/* Subject Picker */}
//           <View style={styles.inputWrapper}>

//             <Controller
//               control={control}
//               name="subject"
//               rules={{
//                 required: 'Please select a subject.',
//               }}
//               render={({field: {value}}) => (
//                 <Pressable
//                   style={[
//                     styles.subjectInput,
//                     errors.subject && styles.inputError,
//                   ]}
//                   onPress={() => setSubjectModalVisible(true)}
//                 >
//                   <Text
//                     style={[
//                       styles.subjectText,
//                       !value && styles.placeholderText,
//                     ]}
//                   >
//                     {value || 'Subject *'}
//                   </Text>

//                   <ChevronRight
//                     size={moderateScale(17)}
//                     color="#71301E"
//                   />
//                 </Pressable>
//               )}
//             />

//             {errors.subject && (
//               <Text style={styles.errorText}>
//                 {errors.subject.message}
//               </Text>
//             )}

//           </View>

//           {/* Message */}
//           {renderInput({
//             name: 'message',
//             placeholder: 'Your Message *',
//             multiline: true,
//             rules: {
//               required: 'Please enter your message.',
//               minLength: {
//                 value: 10,
//                 message: 'Message must contain at least 10 characters.',
//               },
//             },
//             maxLength: 1000,
//           })}

//           {/* Submit Button */}
//           <Pressable
//             style={styles.submitButton}
//             onPress={handleSubmit(onSubmit)}
//           >
//             <Text style={styles.submitButtonText}>
//               Send Message
//             </Text>
//           </Pressable>

//         </View>

//         {/* Footer */}
//         <View style={styles.footer}>

//           <Text style={styles.copyright}>
//             © 2026 Brahmin Community. All Rights Reserved.
//           </Text>

//           <View style={styles.footerLinks}>
//             <Pressable
//               onPress={() => navigation.navigate('PrivacyPolicy')}
//             >
//               <Text style={styles.footerLink}>
//                 Privacy Policy
//               </Text>
//             </Pressable>

//             <Text style={styles.footerSeparator}>
//               ·
//             </Text>

//             <Pressable
//               onPress={() => navigation.navigate('TermsOfUse')}
//             >
//               <Text style={styles.footerLink}>
//                 Terms of Use
//               </Text>
//             </Pressable>
//           </View>

//         </View>

//       </ScrollView>

//       {/* Subject Selection Modal */}
//       <Modal
//         visible={subjectModalVisible}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setSubjectModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>

//           <View style={styles.modalCard}>

//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>
//                 Select Subject
//               </Text>

//               <Pressable
//                 onPress={() => setSubjectModalVisible(false)}
//               >
//                 <X
//                   size={moderateScale(22)}
//                   color="#71301E"
//                 />
//               </Pressable>
//             </View>

//             {subjectOptions.map(option => (
//               <Pressable
//                 key={option}
//                 style={styles.subjectOption}
//                 onPress={() => {
//                   setValue('subject', option, {
//                     shouldValidate: true,
//                   });

//                   setSubjectModalVisible(false);
//                 }}
//               >
//                 <Text style={styles.subjectOptionText}>
//                   {option}
//                 </Text>
//               </Pressable>
//             ))}

//           </View>
//         </View>
//       </Modal>

//     </View>
//   );
// };

// export default ContactUsScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   scrollContent: {
//     padding: spacing(2),
//     paddingBottom: spacing(3),
//   },

//   heroCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.8),
//     marginBottom: spacing(1.5),
//   },

//   eyebrow: {
//     color: theme.colors.primary,
//     fontSize: fontSize(9),
//     fontWeight: '800',
//     letterSpacing: 1.5,
//     marginBottom: spacing(0.7),
//   },

//   heroTitle: {
//     color: theme.colors.primary,
//     fontSize: fontSize(25),
//     fontWeight: '800',
//     marginBottom: spacing(0.5),
//   },

//   heroDescription: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(18),
//     opacity: 0.8,
//   },

//   contactSection: {
//     marginBottom: spacing(1.5),
//   },

//   sectionTitle: {
//     color: theme.colors.primary,
//     fontSize: fontSize(18),
//     fontWeight: '800',
//     marginBottom: spacing(1),
//   },

//   sectionDescription: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(18),
//     opacity: 0.75,
//     marginBottom: spacing(1.5),
//   },

//   contactCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1.2),
//     paddingVertical: spacing(0.7),
//   },

//   contactItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: spacing(0.7),
//     gap: spacing(1.2),
//   },

//   contactIcon: {
//     width: moderateScale(30),
//     height: moderateScale(30),
//     backgroundColor: theme.colors.background,
//     borderRadius: moderateScale(7),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   contactTextContainer: {
//     flex: 1,
//   },

//   contactTitle: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     fontWeight: '700',
//   },

//   contactValue: {
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     opacity: 0.75,
//     marginTop: spacing(0.3),
//   },

//   formCard: {
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     padding: spacing(1.5),
//   },

//   formTitle: {
//     color: theme.colors.primary,
//     fontSize: fontSize(17),
//     fontWeight: '800',
//     marginBottom: spacing(0.8),
//   },

//   formDescription: {
//     color: theme.colors.text,
//     fontSize: fontSize(11),
//     lineHeight: moderateScale(17),
//     opacity: 0.8,
//     marginBottom: spacing(1.2),
//   },

//   inputWrapper: {
//     marginBottom: spacing(1),
//   },

//   input: {
//     minHeight: moderateScale(39),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1.2),
//     paddingVertical: spacing(0.8),
//     color: '#30231D',
//     fontSize: fontSize(12),
//   },

//   messageInput: {
//     height: moderateScale(74),
//     paddingTop: spacing(1),
//   },

//   inputError: {
//     borderColor: '#D32F2F',
//   },

//   errorText: {
//     color: '#D32F2F',
//     fontSize: fontSize(10),
//     marginTop: spacing(0.5),
//   },

//   subjectInput: {
//     minHeight: moderateScale(39),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1.2),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   subjectText: {
//     color: '#30231D',
//     fontSize: fontSize(12),
//   },

//   placeholderText: {
//     color: '#777777',
//   },

//   submitButton: {
//     height: moderateScale(40),
//     backgroundColor: '#61230F',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: spacing(0.2),
//   },

//   submitButtonText: {
//     color: '#FFFFFF',
//     fontSize: fontSize(12),
//     fontWeight: '700',
//   },

//   footer: {
//     paddingTop: spacing(2),
//   },

//   copyright: {
//     color: theme.colors.text,
//     fontSize: fontSize(9),
//     opacity: 0.75,
//     marginBottom: spacing(0.8),
//   },

//   footerLinks: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: spacing(1),
//   },

//   footerLink: {
//     color: theme.colors.primary,
//     fontSize: fontSize(10),
//     fontWeight: '600',
//   },

//   footerSeparator: {
//     color: theme.colors.text,
//   },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'flex-end',
//   },

//   modalCard: {
//     backgroundColor: theme.colors.card,
//     padding: spacing(2),
//     borderTopLeftRadius: moderateScale(16),
//     borderTopRightRadius: moderateScale(16),
//   },

//   modalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: spacing(1.5),
//   },

//   modalTitle: {
//     color: theme.colors.primary,
//     fontSize: fontSize(17),
//     fontWeight: '800',
//   },

//   subjectOption: {
//     paddingVertical: spacing(1.5),
//     borderBottomWidth: 1,
//     borderBottomColor: theme.colors.border,
//   },

//   subjectOptionText: {
//     color: theme.colors.text,
//     fontSize: fontSize(14),
//   },
// }));
