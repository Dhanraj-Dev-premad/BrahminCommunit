
import React, {useState} from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';

import {Controller, useForm} from 'react-hook-form';

import {
  CalendarDays,
  Check,
  ChevronDown,
  X,
} from 'lucide-react-native';

import {useTranslation} from 'react-i18next';
import {StyleSheet} from 'react-native-unistyles';

import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {KeyboardStickyView} from 'react-native-keyboard-controller';

import {
  moderateScale,
  fontSize,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';
import ScreenHeader from '../../components/common/ScreenHeader';
import {registerMember} from '../../api/services/memberService';

// ------------------------------------------
// DATA
// ------------------------------------------

const STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

const COUNTRY_CODES = [
  {label: 'India', code: '+91', flag: '🇮🇳'},
  {label: 'United States', code: '+1', flag: '🇺🇸'},
  {label: 'United Kingdom', code: '+44', flag: '🇬🇧'},
  {label: 'Canada', code: '+1', flag: '🇨🇦'},
  {label: 'Australia', code: '+61', flag: '🇦🇺'},
];

// ------------------------------------------
// SCREEN
// ------------------------------------------

const MemberRegistrationScreen = ({navigation}) => {
  const {t} = useTranslation();
  const fonts = useAppFonts();

  const font = weight => ({
    fontFamily: fonts[weight] || fonts.regular,
  });

  // COUNTRY SELECTION

  const [selectedCountry, setSelectedCountry] = useState(
    COUNTRY_CODES[0],
  );

  const [countryModalVisible, setCountryModalVisible] =
    useState(false);

  // STATE SELECTION

  const [stateModalVisible, setStateModalVisible] =
    useState(false);

  // TERMS

  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // SUBMIT LOADING

  const [submitting, setSubmitting] = useState(false);

  // SUCCESS MODAL

  const [successModalVisible, setSuccessModalVisible] =
    useState(false);

  const [referenceId, setReferenceId] = useState('');

  // ------------------------------------------
  // REACT HOOK FORM
  // ------------------------------------------

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: {errors},
  } = useForm({
    defaultValues: {
      fullName: '',
      mobile: '',
      email: '',
      dob: '',
      gender: 'Male',
      gotra: '',
      nativePlace: '',
      state: '',
      city: '',
    },
    mode: 'onTouched',
  });

  const selectedState = watch('state');

  // ------------------------------------------
  // DATE FORMAT CONVERSION
  // DD/MM/YYYY -> YYYY-MM-DD
  // ------------------------------------------

  const convertDateToApiFormat = date => {
    const [day, month, year] = date.split('/');
    return `${year}-${month}-${day}`;
  };

  // ------------------------------------------
  // FORM SUBMISSION API
  // ------------------------------------------

  const onSubmit = async data => {
    if (!acceptedTerms) {
      Alert.alert(
        t('memberRegistration.alerts.termsRequired'),
        t('memberRegistration.alerts.acceptTerms'),
      );
      return;
    }

    if (submitting) {
      return;
    }

    try {
      setSubmitting(true);

      const registrationData = {
        full_name: data.fullName.trim(),
        mobile_number: data.mobile.trim(),
        email: data.email.trim(),
        dob: convertDateToApiFormat(data.dob),
        gender: data.gender,
        gotra: data.gotra.trim(),
        native_place: data.nativePlace.trim(),
        city: data.city.trim(),
        state: data.state,
        agreed_terms: true,
      };

      console.log(
        'Member Registration Payload:',
        registrationData,
      );

      const response = await registerMember(registrationData);

      console.log('Member Registration Response:', response);

      if (response?.status === true) {
        // Actual ID received from backend
        setReferenceId(String(response.data.id));

        setSuccessModalVisible(true);
      } else {
        Alert.alert(
          t('memberRegistration.title'),
          response?.message ||
            'Registration failed. Please try again.',
        );
      }
    } catch (error) {
      console.log(
        'Member Registration Error:',
        error.response?.data || error.message,
      );

      const errorMessage =
        error.response?.data?.message ||
        'Something went wrong. Please try again.';

      Alert.alert(
        t('memberRegistration.title'),
        errorMessage,
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ------------------------------------------
  // CLOSE SUCCESS MODAL
  // ------------------------------------------

  const closeSuccessModal = () => {
    setSuccessModalVisible(false);
  };

  // ------------------------------------------
  // DONE BUTTON
  // ------------------------------------------

  const handleDone = () => {
    setSuccessModalVisible(false);
    navigation.goBack();
  };

  // ------------------------------------------
  // REUSABLE TEXT FIELD
  // ------------------------------------------

  const renderField = ({
    name,
    label,
    placeholder,
    required = false,
    keyboardType = 'default',
    rules = {},
    maxLength,
  }) => (
    <View style={styles.fieldContainer}>
      <Text style={[styles.label, font('medium')]}>
        {label}
        {required && (
          <Text style={[styles.required, font('medium')]}>
            {' '}*
          </Text>
        )}
      </Text>

      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({field: {onChange, onBlur, value}}) => (
          <TextInput
            style={[
              styles.input,
              font('regular'),
              errors[name] && styles.inputError,
            ]}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder={placeholder}
            placeholderTextColor="#999999"
            keyboardType={keyboardType}
            maxLength={maxLength}
            autoCapitalize={
              name === 'email' ? 'none' : 'sentences'
            }
          />
        )}
      />

      {errors[name] && (
        <Text style={[styles.errorText, font('regular')]}>
          {errors[name].message}
        </Text>
      )}
    </View>
  );

  // ------------------------------------------
  // REUSABLE SELECTION MODAL
  // ------------------------------------------

  const renderSelectionModal = ({
    visible,
    onClose,
    title,
    data,
    onSelect,
    isSelected,
    getLabel,
    keyExtractor,
  }) => (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>

      <Pressable
        style={styles.modalOverlay}
        onPress={onClose}>

        <Pressable
          style={styles.modalContent}
          onPress={event => event.stopPropagation()}>

          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, font('bold')]}>
              {title}
            </Text>

            <Pressable onPress={onClose} hitSlop={10}>
              <X size={22} color="#61230F" />
            </Pressable>
          </View>

          <FlatList
            data={data}
            keyExtractor={keyExtractor}
            keyboardShouldPersistTaps="handled"
            renderItem={({item}) => {
              const selected = isSelected(item);

              return (
                <Pressable
                  style={styles.modalOption}
                  onPress={() => {
                    onSelect(item);
                    onClose();
                  }}>

                  <Text
                    style={[
                      styles.modalOptionText,
                      font('regular'),
                    ]}>
                    {getLabel(item)}
                  </Text>

                  {selected && (
                    <Check size={19} color="#600D19" />
                  )}
                </Pressable>
              );
            }}
          />

        </Pressable>
      </Pressable>
    </Modal>
  );

  // ------------------------------------------
  // MAIN UI
  // ------------------------------------------

  return (
    <View style={styles.container}>

      <ScreenHeader
        title={t('memberRegistration.title')}
        navigation={navigation}
      />

      <KeyboardAwareScrollView
  style={styles.flex}
  enableOnAndroid
  enableAutomaticScroll
  extraScrollHeight={moderateScale(35)}
  extraHeight={moderateScale(120)}
  keyboardOpeningTime={0}
  keyboardShouldPersistTaps="handled"
  showsVerticalScrollIndicator={false}
  contentContainerStyle={styles.scrollContent}
>

        {/* FULL NAME */}

        {renderField({
          name: 'fullName',
          label: t('memberRegistration.fields.fullName'),
          placeholder: t('memberRegistration.placeholders.fullName'),
          required: true,
          rules: {
            required: t('memberRegistration.validation.fullNameRequired'),
            minLength: {
              value: 2,
              message: t('memberRegistration.validation.fullNameMin'),
            },
          },
        })}

        {/* MOBILE NUMBER */}

        <View style={styles.fieldContainer}>
          <Text style={[styles.label, font('medium')]}>
            {t('memberRegistration.fields.mobile')}
            <Text style={[styles.required, font('medium')]}>
              {' '}*
            </Text>
          </Text>

          <View
            style={[
              styles.mobileContainer,
              errors.mobile && styles.inputError,
            ]}>

            <Pressable
              style={styles.countrySelector}
              onPress={() => setCountryModalVisible(true)}>

              <Text style={[styles.flag, font('regular')]}>
                {selectedCountry.flag}
              </Text>

              <Text style={[styles.countryCode, font('medium')]}>
                {selectedCountry.code}
              </Text>

              <ChevronDown size={15} color="#777777" />
            </Pressable>

            <Controller
              control={control}
              name="mobile"
              rules={{
                required: t('memberRegistration.validation.mobileRequired'),
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: t('memberRegistration.validation.mobileInvalid'),
                },
              }}
              render={({field: {onChange, onBlur, value}}) => (
                <TextInput
                  style={[
                    styles.mobileInput,
                    font('regular'),
                  ]}
                  value={value}
                  onChangeText={text =>
                    onChange(text.replace(/[^0-9]/g, ''))
                  }
                  onBlur={onBlur}
                  placeholder={t('memberRegistration.placeholders.mobile')}
                  placeholderTextColor="#999999"
                  keyboardType="phone-pad"
                  maxLength={10}
                />
              )}
            />

          </View>

          {errors.mobile && (
            <Text style={[styles.errorText, font('regular')]}>
              {errors.mobile.message}
            </Text>
          )}
        </View>

        {/* EMAIL */}

        {renderField({
          name: 'email',
          label: t('memberRegistration.fields.email'),
          placeholder: t('memberRegistration.placeholders.email'),
          keyboardType: 'email-address',
          rules: {
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: t('memberRegistration.validation.emailInvalid'),
            },
          },
        })}

        {/* DATE OF BIRTH */}

        <View style={styles.fieldContainer}>
          <Text style={[styles.label, font('medium')]}>
            {t('memberRegistration.fields.dob')}
            <Text style={[styles.required, font('medium')]}>
              {' '}*
            </Text>
          </Text>

          <View style={styles.dateContainer}>
            <CalendarDays
              size={moderateScale(19)}
              color="#777777"
            />

            <Controller
              control={control}
              name="dob"
              rules={{
                required: t('memberRegistration.validation.dobRequired'),
                validate: value => {
                  const match = value.match(
                    /^([0-3]\d)\/([0-1]\d)\/(\d{4})$/,
                  );

                  if (!match) {
                    return t('memberRegistration.validation.dobFormat');
                  }

                  const [, day, month, year] = match;

                  const date = new Date(
                    Number(year),
                    Number(month) - 1,
                    Number(day),
                  );

                  if (
                    date.getDate() !== Number(day) ||
                    date.getMonth() !== Number(month) - 1 ||
                    date.getFullYear() !== Number(year)
                  ) {
                    return t('memberRegistration.validation.dobInvalid');
                  }

                  if (date > new Date()) {
                    return t('memberRegistration.validation.dobFuture');
                  }

                  return true;
                },
              }}
              render={({field: {onChange, onBlur, value}}) => (
                <TextInput
                  style={[
                    styles.dateInput,
                    font('regular'),
                  ]}
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder={t('memberRegistration.placeholders.dob')}
                  placeholderTextColor="#999999"
                  keyboardType="numbers-and-punctuation"
                  maxLength={10}
                />
              )}
            />
          </View>

          {errors.dob && (
            <Text style={[styles.errorText, font('regular')]}>
              {errors.dob.message}
            </Text>
          )}
        </View>

        {/* GENDER */}

        <View style={styles.fieldContainer}>
          <Text style={[styles.label, font('medium')]}>
            {t('memberRegistration.fields.gender')}
            <Text style={[styles.required, font('medium')]}>
              {' '}*
            </Text>
          </Text>

          <Controller
            control={control}
            name="gender"
            rules={{
              required: t('memberRegistration.validation.genderRequired'),
            }}
            render={({field: {value, onChange}}) => (
              <View style={styles.genderContainer}>
                {['Male', 'Female'].map(item => {
                  const selected = value === item;

                  return (
                    <Pressable
                      key={item}
                      style={styles.genderOption}
                      onPress={() => onChange(item)}
                      accessibilityRole="radio"
                      accessibilityState={{selected}}>

                      <View
                        style={[
                          styles.radioOuter,
                          selected && styles.radioOuterSelected,
                        ]}>
                        {selected && (
                          <View style={styles.radioInner} />
                        )}
                      </View>

                      <Text style={[styles.genderText, font('regular')]}>
                        {t(`memberRegistration.gender.${item.toLowerCase()}`)}
                      </Text>

                    </Pressable>
                  );
                })}
              </View>
            )}
          />

          {errors.gender && (
            <Text style={[styles.errorText, font('regular')]}>
              {errors.gender.message}
            </Text>
          )}
        </View>

        {/* GOTRA */}

        {renderField({
          name: 'gotra',
          label: t('memberRegistration.fields.gotra'),
          placeholder: t('memberRegistration.placeholders.gotra'),
          required: true,
          rules: {
            required: t('memberRegistration.validation.gotraRequired'),
          },
        })}

        {/* NATIVE PLACE */}

        {renderField({
          name: 'nativePlace',
          label: t('memberRegistration.fields.nativePlace'),
          placeholder: t('memberRegistration.placeholders.nativePlace'),
        })}

        {/* STATE */}

        <View style={styles.fieldContainer}>
          <Text style={[styles.label, font('medium')]}>
            {t('memberRegistration.fields.state')}
            <Text style={[styles.required, font('medium')]}>
              {' '}*
            </Text>
          </Text>

          <Pressable
            style={[
              styles.dropdown,
              errors.state && styles.inputError,
            ]}
            onPress={() => setStateModalVisible(true)}>

            <Text
              style={[
                styles.dropdownText,
                font('regular'),
                !selectedState && styles.placeholderText,
              ]}>
              {selectedState || t('memberRegistration.placeholders.state')}
            </Text>

            <ChevronDown
              size={moderateScale(19)}
              color="#777777"
            />
          </Pressable>

          {errors.state && (
            <Text style={[styles.errorText, font('regular')]}>
              {errors.state.message}
            </Text>
          )}
        </View>

        {/* CITY */}

        {renderField({
          name: 'city',
          label: t('memberRegistration.fields.city'),
          placeholder: t('memberRegistration.placeholders.city'),
          required: true,
          rules: {
            required: t('memberRegistration.validation.cityRequired'),
          },
        })}

        {/* TERMS AND CONDITIONS */}

        <View style={styles.termsContainer}>
          <Pressable
            style={[
              styles.checkbox,
              acceptedTerms && styles.checkboxChecked,
            ]}
            onPress={() =>
              setAcceptedTerms(previous => !previous)
            }
            accessibilityRole="checkbox"
            accessibilityState={{checked: acceptedTerms}}>

            {acceptedTerms && (
              <Check
                size={moderateScale(15)}
                color="#FFFFFF"
                strokeWidth={3}
              />
            )}
          </Pressable>

          <Text style={[styles.termsText, font('regular')]}>
            {t('memberRegistration.terms.agree')}{' '}

            <Text
              style={[styles.termsLink, font('semiBold')]}
              onPress={() =>
                Alert.alert(
                  t('memberRegistration.terms.title'),
                  t('memberRegistration.terms.connectTerms'),
                )
              }>
              {t('memberRegistration.terms.termsAndConditions')}
            </Text>

            {' '}{t('memberRegistration.terms.and')}{' '}

            <Text
              style={[styles.termsLink, font('semiBold')]}
              onPress={() =>
                Alert.alert(
                  t('memberRegistration.terms.privacyTitle'),
                  t('memberRegistration.terms.connectPrivacy'),
                )
              }>
              {t('memberRegistration.terms.privacyPolicy')}
            </Text>
            .
          </Text>
        </View>

      </KeyboardAwareScrollView>

      {/* SUBMIT BUTTON */}

      <KeyboardStickyView offset={{closed: 0, opened: 0}}>
        <Pressable
          disabled={submitting}
          style={({pressed}) => [
            styles.submitButton,
            pressed && !submitting && styles.submitPressed,
            submitting && {opacity: 0.7},
          ]}
          onPress={handleSubmit(onSubmit)}>

          {submitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={[styles.submitText, font('semiBold')]}>
              {t('memberRegistration.submit')}
            </Text>
          )}
        </Pressable>
      </KeyboardStickyView>

      {/* COUNTRY SELECTION MODAL */}

      {renderSelectionModal({
        visible: countryModalVisible,
        onClose: () => setCountryModalVisible(false),
        title: t('memberRegistration.modals.selectCountry'),
        data: COUNTRY_CODES,
        onSelect: setSelectedCountry,
        isSelected: item =>
          selectedCountry.label === item.label &&
          selectedCountry.code === item.code,
        getLabel: item =>
          `${item.flag}  ${item.label} (${item.code})`,
        keyExtractor: item => `${item.label}-${item.code}`,
      })}

      {/* STATE SELECTION MODAL */}

      {renderSelectionModal({
        visible: stateModalVisible,
        onClose: () => setStateModalVisible(false),
        title: t('memberRegistration.modals.selectState'),
        data: STATES,
        onSelect: item =>
          setValue('state', item, {
            shouldValidate: true,
            shouldDirty: true,
          }),
        isSelected: item => selectedState === item,
        getLabel: item => item,
        keyExtractor: item => item,
      })}

      {/* SUCCESS MODAL */}

      <Modal
        visible={successModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={closeSuccessModal}>

        <View style={styles.successOverlay}>
          <View style={styles.successModal}>

            {/* HEADER */}

            <View style={styles.successHeader}>
              <View style={styles.successHeaderContent}>

                <Text style={[styles.communityLabel, font('medium')]}>
                  {t('memberRegistration.success.headerLabel')}
                </Text>

                <Text style={[styles.successHeading, font('bold')]}>
                  {t('memberRegistration.success.thankYou')}
                </Text>

                <Text style={[styles.successSubheading, font('regular')]}>
                  {t('memberRegistration.success.headerDescription')}
                </Text>
              </View>

              <Pressable
                style={styles.closeButton}
                onPress={closeSuccessModal}
                hitSlop={10}>
                <X size={20} color="#FFFFFF" />
              </Pressable>
            </View>

            {/* BODY */}

            <View style={styles.successBody}>
              <View style={styles.successIconContainer}>
                <Check
                  size={38}
                  color="#087A50"
                  strokeWidth={2.5}
                />
              </View>

              <Text style={[styles.receivedTitle, font('bold')]}>
                {t('memberRegistration.success.successTitle')}
              </Text>

              <Text style={[styles.receivedDescription, font('regular')]}>
                {t('memberRegistration.success.successDescription')}
              </Text>

              {/* APPLICATION DETAILS */}

              <View style={styles.applicationDetails}>
                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, font('regular')]}>
                    {t('memberRegistration.success.referenceId')}
                  </Text>

                  <Text style={[styles.detailValue, font('bold')]}>
                    #{referenceId}
                  </Text>
                </View>

                <View style={styles.detailDivider} />

                <View style={styles.detailRow}>
                  <Text style={[styles.detailLabel, font('regular')]}>
                    {t('memberRegistration.success.applicationStatus')}
                  </Text>

                  <View style={styles.statusBadge}>
                    <View style={styles.statusDot} />

                    <Text style={[styles.statusText, font('medium')]}>
                      {t('memberRegistration.success.underReview')}
                    </Text>
                  </View>
                </View>
              </View>

              {/* DONE BUTTON */}

              <Pressable
                style={({pressed}) => [
                  styles.successDoneButton,
                  pressed && styles.submitPressed,
                ]}
                onPress={handleDone}>

                <Text style={[styles.successDoneText, font('semiBold')]}>
                  {t('memberRegistration.success.done')}
                </Text>
              </Pressable>

            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
};

export default MemberRegistrationScreen;

// ------------------------------------------
// STYLES
// ------------------------------------------

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  flex: {
    flex: 1,
  },

  scrollContent: {
  paddingHorizontal: moderateScale(16),
  paddingTop: moderateScale(12),
  paddingBottom: moderateScale(120),
},

  fieldContainer: {
    marginBottom: moderateScale(15),
  },

  label: {
    fontSize: fontSize(13),
    color: theme.colors.text,
    marginBottom: moderateScale(6),
  },

  required: {
    color: '#B3261E',
  },

  input: {
    height: moderateScale(45),
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: moderateScale(12),
    fontSize: fontSize(14),
    color: '#333333',
    borderRadius: 0,
  },

  inputError: {
    borderColor: '#C62828',
  },

  errorText: {
    color: '#C62828',
    fontSize: fontSize(11),
    marginTop: moderateScale(4),
  },

  // MOBILE

  mobileContainer: {
    height: moderateScale(45),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },

  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(9),
    height: '100%',
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
    gap: moderateScale(5),
  },

  flag: {
    fontSize: fontSize(16),
  },

  countryCode: {
    color: '#444444',
    fontSize: fontSize(13),
  },

  mobileInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: moderateScale(10),
    color: '#333333',
    fontSize: fontSize(14),
  },

  // DATE OF BIRTH

  dateContainer: {
    height: moderateScale(45),
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(12),
    gap: moderateScale(10),
  },

  dateInput: {
    flex: 1,
    height: '100%',
    color: '#333333',
    fontSize: fontSize(14),
  },

  // GENDER

  genderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(25),
    paddingVertical: moderateScale(3),
  },

  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(7),
    paddingVertical: moderateScale(3),
  },

  radioOuter: {
    width: moderateScale(22),
    height: moderateScale(22),
    borderRadius: moderateScale(11),
    borderWidth: 1.5,
    borderColor: '#BDBDBD',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  radioOuterSelected: {
    backgroundColor: '#700F18',
    borderColor: '#700F18',
  },

  radioInner: {
    width: moderateScale(8),
    height: moderateScale(8),
    borderRadius: moderateScale(4),
    backgroundColor: '#FFFFFF',
  },

  genderText: {
    fontSize: fontSize(14),
    color: theme.colors.text,
  },

  // STATE DROPDOWN

  dropdown: {
    height: moderateScale(45),
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: theme.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(12),
  },

  dropdownText: {
    fontSize: fontSize(14),
    color: '#333333',
  },

  placeholderText: {
    color: '#999999',
  },

  // TERMS

  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: moderateScale(2),
    marginBottom: moderateScale(23),
    gap: moderateScale(9),
  },

  checkbox: {
    width: moderateScale(19),
    height: moderateScale(19),
    borderWidth: 1.5,
    borderColor: '#600D19',
    borderRadius: moderateScale(3),
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxChecked: {
    backgroundColor: '#600D19',
  },

  termsText: {
    flex: 1,
    fontSize: fontSize(12),
    lineHeight: moderateScale(19),
    color: '#555555',
  },

  termsLink: {
    color: '#61230F',
    textDecorationLine: 'underline',
  },

  // SUBMIT BUTTON

  submitButton: {
    height: moderateScale(46),
    backgroundColor: '#700F18',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(5),
    marginHorizontal: moderateScale(16),
  },

  submitPressed: {
    opacity: 0.8,
  },

  submitText: {
    color: '#FFFFFF',
    fontSize: fontSize(15),
  },

  // COUNTRY / STATE MODALS

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },

  modalContent: {
    backgroundColor: theme.colors.background,
    borderTopLeftRadius: moderateScale(18),
    borderTopRightRadius: moderateScale(18),
    maxHeight: '70%',
    paddingBottom: moderateScale(20),
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: moderateScale(18),
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },

  modalTitle: {
    fontSize: fontSize(17),
    color: '#61230F',
  },

  modalOption: {
    minHeight: moderateScale(48),
    paddingHorizontal: moderateScale(18),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },

  modalOptionText: {
    fontSize: fontSize(14),
    color: theme.colors.text,
  },

  // SUCCESS MODAL

  successOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(2),
  },

  successModal: {
    width: '100%',
    maxWidth: moderateScale(500),
    backgroundColor: '#F8F3EF',
    borderRadius: moderateScale(10),
    overflow: 'hidden',
  },

  // HEADER

  successHeader: {
    backgroundColor: '#60210D',
    minHeight: moderateScale(130),
    paddingHorizontal: moderateScale(30),
    paddingVertical: moderateScale(23),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  successHeaderContent: {
    flex: 1,
  },

  communityLabel: {
    fontSize: fontSize(11),
    letterSpacing: 1.5,
    color: '#E9CFC0',
    marginBottom: moderateScale(12),
  },

  successHeading: {
    fontSize: fontSize(24),
    color: '#FFFFFF',
    marginBottom: moderateScale(7),
  },

  successSubheading: {
    fontSize: fontSize(13),
    color: '#E8D5CB',
    lineHeight: moderateScale(20),
  },

  closeButton: {
    width: moderateScale(39),
    height: moderateScale(39),
    borderRadius: moderateScale(22),
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: moderateScale(10),
  },

  // BODY

  successBody: {
    paddingHorizontal: moderateScale(30),
    paddingTop: moderateScale(28),
    paddingBottom: moderateScale(25),
    alignItems: 'center',
  },

  successIconContainer: {
    width: moderateScale(67),
    height: moderateScale(67),
    borderRadius: moderateScale(35),
    backgroundColor: '#CFF8E8',
    borderWidth: moderateScale(3),
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: moderateScale(23),
  },

  receivedTitle: {
    fontSize: fontSize(18),
    color: '#222222',
    textAlign: 'center',
    marginBottom: moderateScale(10),
  },

  receivedDescription: {
    fontSize: fontSize(13),
    color: '#66605C',
    lineHeight: moderateScale(21),
    textAlign: 'center',
    marginBottom: moderateScale(25),
  },

  // APPLICATION DETAILS

  applicationDetails: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: '#E9E3DD',
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(8),
    marginBottom: moderateScale(23),
  },

  detailRow: {
    minHeight: moderateScale(43),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  detailLabel: {
    fontSize: fontSize(12),
    color: '#777777',
  },

  detailValue: {
    fontSize: fontSize(12),
    color: '#222222',
  },

  detailDivider: {
    height: 1,
    backgroundColor: '#EEEEEE',
  },

  // STATUS BADGE

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(6),
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#F5E8A8',
    borderRadius: moderateScale(20),
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(5),
  },

  statusDot: {
    width: moderateScale(6),
    height: moderateScale(6),
    borderRadius: moderateScale(4),
    backgroundColor: '#D88A00',
  },

  statusText: {
    fontSize: fontSize(10),
    color: '#92500D',
  },

  // DONE BUTTON

  successDoneButton: {
    width: '100%',
    height: moderateScale(47),
    backgroundColor: '#60210D',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(7),
  },

  successDoneText: {
    fontSize: fontSize(15),
    color: '#FFFFFF',
  },
}));

// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   ScrollView,
//   Modal,
//   FlatList,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';

// import {Controller, useForm} from 'react-hook-form';

// import {
//   CalendarDays,
//   Check,
//   ChevronDown,
//   X,
// } from 'lucide-react-native';

// import {useTranslation} from 'react-i18next';
// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';
// import ScreenHeader from '../../components/common/ScreenHeader';

// // ------------------------------------------
// // DATA
// // ------------------------------------------

// const STATES = [
//   'Andhra Pradesh',
//   'Arunachal Pradesh',
//   'Assam',
//   'Bihar',
//   'Chhattisgarh',
//   'Delhi',
//   'Goa',
//   'Gujarat',
//   'Haryana',
//   'Himachal Pradesh',
//   'Jharkhand',
//   'Karnataka',
//   'Kerala',
//   'Madhya Pradesh',
//   'Maharashtra',
//   'Manipur',
//   'Meghalaya',
//   'Mizoram',
//   'Nagaland',
//   'Odisha',
//   'Punjab',
//   'Rajasthan',
//   'Sikkim',
//   'Tamil Nadu',
//   'Telangana',
//   'Tripura',
//   'Uttar Pradesh',
//   'Uttarakhand',
//   'West Bengal',
// ];

// const COUNTRY_CODES = [
//   {label: 'India', code: '+91', flag: '🇮🇳'},
//   {label: 'United States', code: '+1', flag: '🇺🇸'},
//   {label: 'United Kingdom', code: '+44', flag: '🇬🇧'},
//   {label: 'Canada', code: '+1', flag: '🇨🇦'},
//   {label: 'Australia', code: '+61', flag: '🇦🇺'},
// ];

// // ------------------------------------------
// // SCREEN
// // ------------------------------------------

// const MemberRegistrationScreen = ({navigation}) => {
//   const {t} = useTranslation();
//   const fonts = useAppFonts();

//   // Dynamic font helper
//   const font = weight => ({
//     fontFamily: fonts[weight] || fonts.regular,
//   });

//   // COUNTRY SELECTION

//   const [selectedCountry, setSelectedCountry] = useState(
//     COUNTRY_CODES[0],
//   );

//   const [countryModalVisible, setCountryModalVisible] =
//     useState(false);

//   // STATE SELECTION

//   const [stateModalVisible, setStateModalVisible] =
//     useState(false);

//   // TERMS

//   const [acceptedTerms, setAcceptedTerms] = useState(false);

//   // SUCCESS MODAL

//   const [successModalVisible, setSuccessModalVisible] =
//     useState(false);

//   const [referenceId, setReferenceId] = useState('');

//   // ------------------------------------------
//   // REACT HOOK FORM
//   // ------------------------------------------

//   const {
//     control,
//     handleSubmit,
//     setValue,
//     watch,
//     formState: {errors},
//   } = useForm({
//     defaultValues: {
//       fullName: '',
//       mobile: '',
//       email: '',
//       dob: '',
//       gender: 'Male',
//       gotra: '',
//       nativePlace: '',
//       state: '',
//       city: '',
//     },
//     mode: 'onTouched',
//   });

//   const selectedState = watch('state');

//   // ------------------------------------------
//   // FORM SUBMISSION
//   // ------------------------------------------

//   const onSubmit = data => {
//     if (!acceptedTerms) {
//       Alert.alert(
//         t('memberRegistration.alerts.termsRequired'),
//         t('memberRegistration.alerts.acceptTerms'),
//       );
//       return;
//     }

//     const generatedReferenceId = `BC-${new Date().getFullYear()}-${Math.floor(
//       1000 + Math.random() * 9000,
//     )}`;

//     const registrationData = {
//       ...data,
//       countryCode: selectedCountry.code,
//       referenceId: generatedReferenceId,
//       applicationStatus: 'Under Review',
//     };

//     console.log('Member Registration:', registrationData);

//     setReferenceId(generatedReferenceId);
//     setSuccessModalVisible(true);
//   };

//   // ------------------------------------------
//   // CLOSE SUCCESS MODAL
//   // ------------------------------------------

//   const closeSuccessModal = () => {
//     setSuccessModalVisible(false);
//   };

//   // ------------------------------------------
//   // DONE BUTTON
//   // ------------------------------------------

//   const handleDone = () => {
//     setSuccessModalVisible(false);
//     navigation.goBack();
//   };

//   // ------------------------------------------
//   // REUSABLE TEXT FIELD
//   // ------------------------------------------

//   const renderField = ({
//     name,
//     label,
//     placeholder,
//     required = false,
//     keyboardType = 'default',
//     rules = {},
//     maxLength,
//   }) => (
//     <View style={styles.fieldContainer}>
//       <Text style={[styles.label, font('medium')]}>
//         {label}
//         {required && (
//           <Text style={[styles.required, font('medium')]}>
//             {' '}*
//           </Text>
//         )}
//       </Text>

//       <Controller
//         control={control}
//         name={name}
//         rules={rules}
//         render={({field: {onChange, onBlur, value}}) => (
//           <TextInput
//             style={[
//               styles.input,
//               font('regular'),
//               errors[name] && styles.inputError,
//             ]}
//             value={value}
//             onChangeText={onChange}
//             onBlur={onBlur}
//             placeholder={placeholder}
//             placeholderTextColor="#999999"
//             keyboardType={keyboardType}
//             maxLength={maxLength}
//             autoCapitalize={
//               name === 'email' ? 'none' : 'sentences'
//             }
//           />
//         )}
//       />

//       {errors[name] && (
//         <Text style={[styles.errorText, font('regular')]}>
//           {errors[name].message}
//         </Text>
//       )}
//     </View>
//   );

//   // ------------------------------------------
//   // REUSABLE SELECTION MODAL
//   // ------------------------------------------

//   const renderSelectionModal = ({
//     visible,
//     onClose,
//     title,
//     data,
//     onSelect,
//     isSelected,
//     getLabel,
//     keyExtractor,
//   }) => (
//     <Modal
//       visible={visible}
//       transparent
//       animationType="slide"
//       onRequestClose={onClose}>

//       <Pressable
//         style={styles.modalOverlay}
//         onPress={onClose}>

//         <Pressable
//           style={styles.modalContent}
//           onPress={event => event.stopPropagation()}>

//           <View style={styles.modalHeader}>
//             <Text style={[styles.modalTitle, font('bold')]}>
//               {title}
//             </Text>

//             <Pressable onPress={onClose} hitSlop={10}>
//               <X size={22} color="#61230F" />
//             </Pressable>
//           </View>

//           <FlatList
//             data={data}
//             keyExtractor={keyExtractor}
//             keyboardShouldPersistTaps="handled"
//             renderItem={({item}) => {
//               const selected = isSelected(item);

//               return (
//                 <Pressable
//                   style={styles.modalOption}
//                   onPress={() => {
//                     onSelect(item);
//                     onClose();
//                   }}>

//                   <Text
//                     style={[
//                       styles.modalOptionText,
//                       font('regular'),
//                     ]}>
//                     {getLabel(item)}
//                   </Text>

//                   {selected && (
//                     <Check size={19} color="#600D19" />
//                   )}
//                 </Pressable>
//               );
//             }}
//           />

//         </Pressable>
//       </Pressable>
//     </Modal>
//   );

//   // ------------------------------------------
//   // MAIN UI
//   // ------------------------------------------

//   return (
//     <View style={styles.container}>

//       <ScreenHeader
//         title={t('memberRegistration.title')}
//         navigation={navigation}
//       />

//       <KeyboardAvoidingView
//         style={styles.flex}
//         behavior={
//           Platform.OS === 'ios' ? 'padding' : undefined
//         }>

//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           keyboardShouldPersistTaps="handled"
//           contentContainerStyle={styles.scrollContent}>

//           {/* FULL NAME */}

//           {renderField({
//             name: 'fullName',
//             label: t('memberRegistration.fields.fullName'),
//             placeholder: t('memberRegistration.placeholders.fullName'),
//             required: true,
//             rules: {
//               required: t('memberRegistration.validation.fullNameRequired'),
//               minLength: {
//                 value: 2,
//                 message: t('memberRegistration.validation.fullNameMin'),
//               },
//             },
//           })}

//           {/* MOBILE NUMBER */}

//           <View style={styles.fieldContainer}>
//             <Text style={[styles.label, font('medium')]}>
//               {t('memberRegistration.fields.mobile')}
//               <Text style={[styles.required, font('medium')]}>
//                 {' '}*
//               </Text>
//             </Text>

//             <View
//               style={[
//                 styles.mobileContainer,
//                 errors.mobile && styles.inputError,
//               ]}>

//               <Pressable
//                 style={styles.countrySelector}
//                 onPress={() => setCountryModalVisible(true)}>

//                 <Text style={[styles.flag, font('regular')]}>
//                   {selectedCountry.flag}
//                 </Text>

//                 <Text style={[styles.countryCode, font('medium')]}>
//                   {selectedCountry.code}
//                 </Text>

//                 <ChevronDown size={15} color="#777777" />
//               </Pressable>

//               <Controller
//                 control={control}
//                 name="mobile"
//                 rules={{
//                   required: t('memberRegistration.validation.mobileRequired'),
//                   pattern: {
//                     value: /^[0-9]{10}$/,
//                     message: t('memberRegistration.validation.mobileInvalid'),
//                   },
//                 }}
//                 render={({field: {onChange, onBlur, value}}) => (
//                   <TextInput
//                     style={[
//                       styles.mobileInput,
//                       font('regular'),
//                     ]}
//                     value={value}
//                     onChangeText={text =>
//                       onChange(text.replace(/[^0-9]/g, ''))
//                     }
//                     onBlur={onBlur}
//                     placeholder={t('memberRegistration.placeholders.mobile')}
//                     placeholderTextColor="#999999"
//                     keyboardType="phone-pad"
//                     maxLength={10}
//                   />
//                 )}
//               />

//             </View>

//             {errors.mobile && (
//               <Text style={[styles.errorText, font('regular')]}>
//                 {errors.mobile.message}
//               </Text>
//             )}
//           </View>

//           {/* EMAIL */}

//           {renderField({
//             name: 'email',
//             label: t('memberRegistration.fields.email'),
//             placeholder: t('memberRegistration.placeholders.email'),
//             keyboardType: 'email-address',
//             rules: {
//               pattern: {
//                 value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                 message: t('memberRegistration.validation.emailInvalid'),
//               },
//             },
//           })}

//           {/* DATE OF BIRTH */}

//           <View style={styles.fieldContainer}>
//             <Text style={[styles.label, font('medium')]}>
//               {t('memberRegistration.fields.dob')}
//               <Text style={[styles.required, font('medium')]}>
//                 {' '}*
//               </Text>
//             </Text>

//             <View style={styles.dateContainer}>
//               <CalendarDays
//                 size={moderateScale(19)}
//                 color="#777777"
//               />

//               <Controller
//                 control={control}
//                 name="dob"
//                 rules={{
//                   required: t('memberRegistration.validation.dobRequired'),
//                   validate: value => {
//                     const match = value.match(
//                       /^([0-3]\d)\/([0-1]\d)\/(\d{4})$/,
//                     );

//                     if (!match) {
//                       return t('memberRegistration.validation.dobFormat');
//                     }

//                     const [, day, month, year] = match;

//                     const date = new Date(
//                       Number(year),
//                       Number(month) - 1,
//                       Number(day),
//                     );

//                     if (
//                       date.getDate() !== Number(day) ||
//                       date.getMonth() !== Number(month) - 1 ||
//                       date.getFullYear() !== Number(year)
//                     ) {
//                       return t('memberRegistration.validation.dobInvalid');
//                     }

//                     if (date > new Date()) {
//                       return t('memberRegistration.validation.dobFuture');
//                     }

//                     return true;
//                   },
//                 }}
//                 render={({field: {onChange, onBlur, value}}) => (
//                   <TextInput
//                     style={[
//                       styles.dateInput,
//                       font('regular'),
//                     ]}
//                     value={value}
//                     onChangeText={onChange}
//                     onBlur={onBlur}
//                     placeholder={t('memberRegistration.placeholders.dob')}
//                     placeholderTextColor="#999999"
//                     keyboardType="numbers-and-punctuation"
//                     maxLength={10}
//                   />
//                 )}
//               />
//             </View>

//             {errors.dob && (
//               <Text style={[styles.errorText, font('regular')]}>
//                 {errors.dob.message}
//               </Text>
//             )}
//           </View>

//           {/* GENDER */}

//           <View style={styles.fieldContainer}>
//             <Text style={[styles.label, font('medium')]}>
//               {t('memberRegistration.fields.gender')}
//               <Text style={[styles.required, font('medium')]}>
//                 {' '}*
//               </Text>
//             </Text>

//             <Controller
//               control={control}
//               name="gender"
//               rules={{
//                 required: t('memberRegistration.validation.genderRequired'),
//               }}
//               render={({field: {value, onChange}}) => (
//                 <View style={styles.genderContainer}>
//                   {['Male', 'Female'].map(item => {
//                     const selected = value === item;

//                     return (
//                       <Pressable
//                         key={item}
//                         style={styles.genderOption}
//                         onPress={() => onChange(item)}
//                         accessibilityRole="radio"
//                         accessibilityState={{selected}}>

//                         <View
//                           style={[
//                             styles.radioOuter,
//                             selected && styles.radioOuterSelected,
//                           ]}>
//                           {selected && (
//                             <View style={styles.radioInner} />
//                           )}
//                         </View>

//                         <Text style={[styles.genderText, font('regular')]}>
//                           {t(`memberRegistration.gender.${item.toLowerCase()}`)}
//                         </Text>

//                       </Pressable>
//                     );
//                   })}
//                 </View>
//               )}
//             />

//             {errors.gender && (
//               <Text style={[styles.errorText, font('regular')]}>
//                 {errors.gender.message}
//               </Text>
//             )}
//           </View>

//           {/* GOTRA */}

//           {renderField({
//             name: 'gotra',
//             label: t('memberRegistration.fields.gotra'),
//             placeholder: t('memberRegistration.placeholders.gotra'),
//             required: true,
//             rules: {
//               required: t('memberRegistration.validation.gotraRequired'),
//             },
//           })}

//           {/* NATIVE PLACE */}

//           {renderField({
//             name: 'nativePlace',
//             label: t('memberRegistration.fields.nativePlace'),
//             placeholder: t('memberRegistration.placeholders.nativePlace'),
//           })}

//           {/* STATE */}

//           <View style={styles.fieldContainer}>
//             <Text style={[styles.label, font('medium')]}>
//               {t('memberRegistration.fields.state')}
//               <Text style={[styles.required, font('medium')]}>
//                 {' '}*
//               </Text>
//             </Text>

//             <Pressable
//               style={[
//                 styles.dropdown,
//                 errors.state && styles.inputError,
//               ]}
//               onPress={() => setStateModalVisible(true)}>

//               <Text
//                 style={[
//                   styles.dropdownText,
//                   font('regular'),
//                   !selectedState && styles.placeholderText,
//                 ]}>
//                 {selectedState || t('memberRegistration.placeholders.state')}
//               </Text>

//               <ChevronDown
//                 size={moderateScale(19)}
//                 color="#777777"
//               />
//             </Pressable>

//             {errors.state && (
//               <Text style={[styles.errorText, font('regular')]}>
//                 {errors.state.message}
//               </Text>
//             )}
//           </View>

//           {/* CITY */}

//           {renderField({
//             name: 'city',
//             label: t('memberRegistration.fields.city'),
//             placeholder: t('memberRegistration.placeholders.city'),
//             required: true,
//             rules: {
//               required: t('memberRegistration.validation.cityRequired'),
//             },
//           })}

//           {/* TERMS AND CONDITIONS */}

//           <View style={styles.termsContainer}>
//             <Pressable
//               style={[
//                 styles.checkbox,
//                 acceptedTerms && styles.checkboxChecked,
//               ]}
//               onPress={() =>
//                 setAcceptedTerms(previous => !previous)
//               }
//               accessibilityRole="checkbox"
//               accessibilityState={{checked: acceptedTerms}}>

//               {acceptedTerms && (
//                 <Check
//                   size={moderateScale(15)}
//                   color="#FFFFFF"
//                   strokeWidth={3}
//                 />
//               )}
//             </Pressable>

//             <Text style={[styles.termsText, font('regular')]}>
//               {t('memberRegistration.terms.agree')}{' '}

//               <Text
//                 style={[styles.termsLink, font('semiBold')]}
//                 onPress={() =>
//                   Alert.alert(
//                     t('memberRegistration.terms.title'),
//                     t('memberRegistration.terms.connectTerms'),
//                   )
//                 }>
//                 {t('memberRegistration.terms.termsAndConditions')}
//               </Text>

//               {' '}{t('memberRegistration.terms.and')}{' '}

//               <Text
//                 style={[styles.termsLink, font('semiBold')]}
//                 onPress={() =>
//                   Alert.alert(
//                     t('memberRegistration.terms.privacyTitle'),
//                     t('memberRegistration.terms.connectPrivacy'),
//                   )
//                 }>
//                 {t('memberRegistration.terms.privacyPolicy')}
//               </Text>
//               .
//             </Text>
//           </View>

//           {/* SUBMIT BUTTON */}

//           <Pressable
//             style={({pressed}) => [
//               styles.submitButton,
//               pressed && styles.submitPressed,
//             ]}
//             onPress={handleSubmit(onSubmit)}>

//             <Text style={[styles.submitText, font('semiBold')]}>
//               {t('memberRegistration.submit')}
//             </Text>
//           </Pressable>

//         </ScrollView>
//       </KeyboardAvoidingView>

//       {/* COUNTRY SELECTION MODAL */}

//       {renderSelectionModal({
//         visible: countryModalVisible,
//         onClose: () => setCountryModalVisible(false),
//         title: t('memberRegistration.modals.selectCountry'),
//         data: COUNTRY_CODES,
//         onSelect: setSelectedCountry,
//         isSelected: item =>
//           selectedCountry.label === item.label &&
//           selectedCountry.code === item.code,
//         getLabel: item =>
//           `${item.flag}  ${item.label} (${item.code})`,
//         keyExtractor: item => `${item.label}-${item.code}`,
//       })}

//       {/* STATE SELECTION MODAL */}

//       {renderSelectionModal({
//         visible: stateModalVisible,
//         onClose: () => setStateModalVisible(false),
//         title: t('memberRegistration.modals.selectState'),
//         data: STATES,
//         onSelect: item =>
//           setValue('state', item, {
//             shouldValidate: true,
//             shouldDirty: true,
//           }),
//         isSelected: item => selectedState === item,
//         getLabel: item => item,
//         keyExtractor: item => item,
//       })}

//       {/* SUCCESS MODAL */}

//       <Modal
//         visible={successModalVisible}
//         transparent
//         animationType="fade"
//         statusBarTranslucent
//         onRequestClose={closeSuccessModal}>

//         <View style={styles.successOverlay}>
//           <View style={styles.successModal}>

//             {/* HEADER */}

//             <View style={styles.successHeader}>
//               <View style={styles.successHeaderContent}>

//                 <Text style={[styles.communityLabel, font('medium')]}>
//                   {t('memberRegistration.success.headerLabel')}
//                 </Text>

//                 <Text style={[styles.successHeading, font('bold')]}>
//                   {t('memberRegistration.success.thankYou')}
//                 </Text>

//                 <Text style={[styles.successSubheading, font('regular')]}>
//                   {t('memberRegistration.success.headerDescription')}
//                 </Text>
//               </View>

//               <Pressable
//                 style={styles.closeButton}
//                 onPress={closeSuccessModal}
//                 hitSlop={10}>
//                 <X size={20} color="#FFFFFF" />
//               </Pressable>
//             </View>

//             {/* BODY */}

//             <View style={styles.successBody}>
//               <View style={styles.successIconContainer}>
//                 <Check
//                   size={38}
//                   color="#087A50"
//                   strokeWidth={2.5}
//                 />
//               </View>

//               <Text style={[styles.receivedTitle, font('bold')]}>
//                 {t('memberRegistration.success.successTitle')}
//               </Text>

//               <Text style={[styles.receivedDescription, font('regular')]}>
//                 {t('memberRegistration.success.successDescription')}
//               </Text>

//               {/* APPLICATION DETAILS */}

//               <View style={styles.applicationDetails}>
//                 <View style={styles.detailRow}>
//                   <Text style={[styles.detailLabel, font('regular')]}>
//                     {t('memberRegistration.success.referenceId')}
//                   </Text>

//                   <Text style={[styles.detailValue, font('bold')]}>
//                     #{referenceId}
//                   </Text>
//                 </View>

//                 <View style={styles.detailDivider} />

//                 <View style={styles.detailRow}>
//                   <Text style={[styles.detailLabel, font('regular')]}>
//                     {t('memberRegistration.success.applicationStatus')}
//                   </Text>

//                   <View style={styles.statusBadge}>
//                     <View style={styles.statusDot} />

//                     <Text style={[styles.statusText, font('medium')]}>
//                       {t('memberRegistration.success.underReview')}
//                     </Text>
//                   </View>
//                 </View>
//               </View>

//               {/* DONE BUTTON */}

//               <Pressable
//                 style={({pressed}) => [
//                   styles.successDoneButton,
//                   pressed && styles.submitPressed,
//                 ]}
//                 onPress={handleDone}>

//                 <Text style={[styles.successDoneText, font('semiBold')]}>
//                   {t('memberRegistration.success.done')}
//                 </Text>
//               </Pressable>

//             </View>
//           </View>
//         </View>
//       </Modal>

//     </View>
//   );
// };

// export default MemberRegistrationScreen;

// // ------------------------------------------
// // STYLES
// // ------------------------------------------

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   flex: {
//     flex: 1,
//   },

//   scrollContent: {
//     paddingHorizontal: moderateScale(16),
//     paddingTop: moderateScale(12),
//     paddingBottom: moderateScale(30),
//   },

//   fieldContainer: {
//     marginBottom: moderateScale(15),
//   },

//   label: {
//     fontSize: fontSize(13),
//     color: theme.colors.text,
//     marginBottom: moderateScale(6),
//   },

//   required: {
//     color: '#B3261E',
//   },

//   input: {
//     height: moderateScale(45),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     backgroundColor: '#FFFFFF',
//     paddingHorizontal: moderateScale(12),
//     fontSize: fontSize(14),
//     color: '#333333',
//     borderRadius: 0,
//   },

//   inputError: {
//     borderColor: '#C62828',
//   },

//   errorText: {
//     color: '#C62828',
//     fontSize: fontSize(11),
//     marginTop: moderateScale(4),
//   },

//   // MOBILE

//   mobileContainer: {
//     height: moderateScale(45),
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//   },

//   countrySelector: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(9),
//     height: '100%',
//     borderRightWidth: 1,
//     borderRightColor: theme.colors.border,
//     gap: moderateScale(5),
//   },

//   flag: {
//     fontSize: fontSize(16),
//   },

//   countryCode: {
//     color: '#444444',
//     fontSize: fontSize(13),
//   },

//   mobileInput: {
//     flex: 1,
//     height: '100%',
//     paddingHorizontal: moderateScale(10),
//     color: '#333333',
//     fontSize: fontSize(14),
//   },

//   // DATE OF BIRTH

//   dateContainer: {
//     height: moderateScale(45),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     backgroundColor: '#FFFFFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(12),
//     gap: moderateScale(10),
//   },

//   dateInput: {
//     flex: 1,
//     height: '100%',
//     color: '#333333',
//     fontSize: fontSize(14),
//   },

//   // GENDER

//   genderContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(25),
//     paddingVertical: moderateScale(3),
//   },

//   genderOption: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(7),
//     paddingVertical: moderateScale(3),
//   },

//   radioOuter: {
//     width: moderateScale(22),
//     height: moderateScale(22),
//     borderRadius: moderateScale(11),
//     borderWidth: 1.5,
//     borderColor: '#BDBDBD',
//     backgroundColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   radioOuterSelected: {
//     backgroundColor: '#700F18',
//     borderColor: '#700F18',
//   },

//   radioInner: {
//     width: moderateScale(8),
//     height: moderateScale(8),
//     borderRadius: moderateScale(4),
//     backgroundColor: '#FFFFFF',
//   },

//   genderText: {
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },

//   // STATE DROPDOWN

//   dropdown: {
//     height: moderateScale(45),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: moderateScale(12),
//   },

//   dropdownText: {
//     fontSize: fontSize(14),
//     color: '#333333',
//   },

//   placeholderText: {
//     color: '#999999',
//   },

//   // TERMS

//   termsContainer: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     marginTop: moderateScale(2),
//     marginBottom: moderateScale(23),
//     gap: moderateScale(9),
//   },

//   checkbox: {
//     width: moderateScale(19),
//     height: moderateScale(19),
//     borderWidth: 1.5,
//     borderColor: '#600D19',
//     borderRadius: moderateScale(3),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   checkboxChecked: {
//     backgroundColor: '#600D19',
//   },

//   termsText: {
//     flex: 1,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(19),
//     color: '#555555',
//   },

//   termsLink: {
//     color: '#61230F',
//     textDecorationLine: 'underline',
//   },

//   // SUBMIT BUTTON

//   submitButton: {
//     height: moderateScale(46),
//     backgroundColor: '#700F18',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: moderateScale(5),
//   },

//   submitPressed: {
//     opacity: 0.8,
//   },

//   submitText: {
//     color: '#FFFFFF',
//     fontSize: fontSize(15),
//   },

//   // COUNTRY / STATE MODALS

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.45)',
//     justifyContent: 'flex-end',
//   },

//   modalContent: {
//     backgroundColor: theme.colors.background,
//     borderTopLeftRadius: moderateScale(18),
//     borderTopRightRadius: moderateScale(18),
//     maxHeight: '70%',
//     paddingBottom: moderateScale(20),
//   },

//   modalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: moderateScale(18),
//     borderBottomWidth: 1,
//     borderBottomColor: theme.colors.border,
//   },

//   modalTitle: {
//     fontSize: fontSize(17),
//     color: '#61230F',
//   },

//   modalOption: {
//     minHeight: moderateScale(48),
//     paddingHorizontal: moderateScale(18),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderBottomWidth: 1,
//     borderBottomColor: theme.colors.border,
//   },

//   modalOptionText: {
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },

//   // SUCCESS MODAL

//   successOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.45)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(2),
//   },

//   successModal: {
//     width: '100%',
//     maxWidth: moderateScale(500),
//     backgroundColor: '#F8F3EF',
//     borderRadius: moderateScale(10),
//     overflow: 'hidden',
//   },

//   // HEADER

//   successHeader: {
//     backgroundColor: '#60210D',
//     minHeight: moderateScale(130),
//     paddingHorizontal: moderateScale(30),
//     paddingVertical: moderateScale(23),
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//   },

//   successHeaderContent: {
//     flex: 1,
//   },

//   communityLabel: {
//     fontSize: fontSize(11),
//     letterSpacing: 1.5,
//     color: '#E9CFC0',
//     marginBottom: moderateScale(12),
//   },

//   successHeading: {
//     fontSize: fontSize(24),
//     color: '#FFFFFF',
//     marginBottom: moderateScale(7),
//   },

//   successSubheading: {
//     fontSize: fontSize(13),
//     color: '#E8D5CB',
//     lineHeight: moderateScale(20),
//   },

//   closeButton: {
//     width: moderateScale(39),
//     height: moderateScale(39),
//     borderRadius: moderateScale(22),
//     backgroundColor: 'rgba(255,255,255,0.16)',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginLeft: moderateScale(10),
//   },

//   // BODY

//   successBody: {
//     paddingHorizontal: moderateScale(30),
//     paddingTop: moderateScale(28),
//     paddingBottom: moderateScale(25),
//     alignItems: 'center',
//   },

//   successIconContainer: {
//     width: moderateScale(67),
//     height: moderateScale(67),
//     borderRadius: moderateScale(35),
//     backgroundColor: '#CFF8E8',
//     borderWidth: moderateScale(3),
//     borderColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: moderateScale(23),
//   },

//   receivedTitle: {
//     fontSize: fontSize(18),
//     color: '#222222',
//     textAlign: 'center',
//     marginBottom: moderateScale(10),
//   },

//   receivedDescription: {
//     fontSize: fontSize(13),
//     color: '#66605C',
//     lineHeight: moderateScale(21),
//     textAlign: 'center',
//     marginBottom: moderateScale(25),
//   },

//   // APPLICATION DETAILS

//   applicationDetails: {
//     width: '100%',
//     backgroundColor: '#FFFFFF',
//     borderRadius: moderateScale(10),
//     borderWidth: 1,
//     borderColor: '#E9E3DD',
//     paddingHorizontal: moderateScale(16),
//     paddingVertical: moderateScale(8),
//     marginBottom: moderateScale(23),
//   },

//   detailRow: {
//     minHeight: moderateScale(43),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   detailLabel: {
//     fontSize: fontSize(12),
//     color: '#777777',
//   },

//   detailValue: {
//     fontSize: fontSize(12),
//     color: '#222222',
//   },

//   detailDivider: {
//     height: 1,
//     backgroundColor: '#EEEEEE',
//   },

//   // STATUS BADGE

//   statusBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(6),
//     backgroundColor: '#FFFBEB',
//     borderWidth: 1,
//     borderColor: '#F5E8A8',
//     borderRadius: moderateScale(20),
//     paddingHorizontal: moderateScale(10),
//     paddingVertical: moderateScale(5),
//   },

//   statusDot: {
//     width: moderateScale(6),
//     height: moderateScale(6),
//     borderRadius: moderateScale(4),
//     backgroundColor: '#D88A00',
//   },

//   statusText: {
//     fontSize: fontSize(10),
//     color: '#92500D',
//   },

//   // DONE BUTTON

//   successDoneButton: {
//     width: '100%',
//     height: moderateScale(47),
//     backgroundColor: '#60210D',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: moderateScale(7),
//   },

//   successDoneText: {
//     fontSize: fontSize(15),
//     color: '#FFFFFF',
//   },
// }));






















// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   ScrollView,
//   Modal,
//   FlatList,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';

// import {Controller, useForm} from 'react-hook-form';

// import {
//   CalendarDays,
//   Check,
//   ChevronDown,
//   X,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import ScreenHeader from '../../components/common/ScreenHeader';

// // ------------------------------------------
// // DATA
// // ------------------------------------------

// const STATES = [
//   'Andhra Pradesh',
//   'Arunachal Pradesh',
//   'Assam',
//   'Bihar',
//   'Chhattisgarh',
//   'Delhi',
//   'Goa',
//   'Gujarat',
//   'Haryana',
//   'Himachal Pradesh',
//   'Jharkhand',
//   'Karnataka',
//   'Kerala',
//   'Madhya Pradesh',
//   'Maharashtra',
//   'Manipur',
//   'Meghalaya',
//   'Mizoram',
//   'Nagaland',
//   'Odisha',
//   'Punjab',
//   'Rajasthan',
//   'Sikkim',
//   'Tamil Nadu',
//   'Telangana',
//   'Tripura',
//   'Uttar Pradesh',
//   'Uttarakhand',
//   'West Bengal',
// ];

// const COUNTRY_CODES = [
//   {label: 'India', code: '+91', flag: '🇮🇳'},
//   {label: 'United States', code: '+1', flag: '🇺🇸'},
//   {label: 'United Kingdom', code: '+44', flag: '🇬🇧'},
//   {label: 'Canada', code: '+1', flag: '🇨🇦'},
//   {label: 'Australia', code: '+61', flag: '🇦🇺'},
// ];

// // ------------------------------------------
// // SCREEN
// // ------------------------------------------

// const MemberRegistrationScreen = ({navigation}) => {
//   // COUNTRY SELECTION

//   const [selectedCountry, setSelectedCountry] = useState(
//     COUNTRY_CODES[0],
//   );

//   const [countryModalVisible, setCountryModalVisible] =
//     useState(false);

//   // STATE SELECTION

//   const [stateModalVisible, setStateModalVisible] =
//     useState(false);

//   // TERMS

//   const [acceptedTerms, setAcceptedTerms] = useState(false);

//   // SUCCESS MODAL

//   const [successModalVisible, setSuccessModalVisible] =
//     useState(false);

//   const [referenceId, setReferenceId] = useState('');

//   // ------------------------------------------
//   // REACT HOOK FORM
//   // ------------------------------------------

//   const {
//     control,
//     handleSubmit,
//     setValue,
//     watch,
//     formState: {errors},
//   } = useForm({
//     defaultValues: {
//       fullName: '',
//       mobile: '',
//       email: '',
//       dob: '',
//       gender: 'Male',
//       gotra: '',
//       nativePlace: '',
//       state: '',
//       city: '',
//     },
//     mode: 'onTouched',
//   });

//   const selectedState = watch('state');

//   // ------------------------------------------
//   // FORM SUBMISSION
//   // ------------------------------------------

//   const onSubmit = data => {
//     if (!acceptedTerms) {
//       Alert.alert(
//         'Terms Required',
//         'Please accept the Terms & Conditions and Privacy Policy.',
//       );
//       return;
//     }

//     // Generate reference ID

//     const generatedReferenceId = `BC-${new Date().getFullYear()}-${Math.floor(
//       1000 + Math.random() * 9000,
//     )}`;

//     // Registration data

//     const registrationData = {
//       ...data,
//       countryCode: selectedCountry.code,
//       referenceId: generatedReferenceId,
//       applicationStatus: 'Under Review',
//     };

//     console.log(
//       'Member Registration:',
//       registrationData,
//     );

//     // Save reference ID

//     setReferenceId(generatedReferenceId);

//     // Show success modal

//     setSuccessModalVisible(true);
//   };

//   // ------------------------------------------
//   // CLOSE SUCCESS MODAL
//   // ------------------------------------------

//   const closeSuccessModal = () => {
//     setSuccessModalVisible(false);
//   };

//   // ------------------------------------------
//   // DONE BUTTON
//   // ------------------------------------------

//   const handleDone = () => {
//     setSuccessModalVisible(false);
//     navigation.goBack();
//   };

//   // ------------------------------------------
//   // REUSABLE TEXT FIELD
//   // ------------------------------------------

//   const renderField = ({
//     name,
//     label,
//     placeholder,
//     required = false,
//     keyboardType = 'default',
//     rules = {},
//     maxLength,
//   }) => (
//     <View style={styles.fieldContainer}>
//       <Text style={styles.label}>
//         {label}
//         {required && (
//           <Text style={styles.required}> *</Text>
//         )}
//       </Text>

//       <Controller
//         control={control}
//         name={name}
//         rules={rules}
//         render={({field: {onChange, onBlur, value}}) => (
//           <TextInput
//             style={[
//               styles.input,
//               errors[name] && styles.inputError,
//             ]}
//             value={value}
//             onChangeText={onChange}
//             onBlur={onBlur}
//             placeholder={placeholder}
//             placeholderTextColor="#999999"
//             keyboardType={keyboardType}
//             maxLength={maxLength}
//             autoCapitalize={
//               name === 'email' ? 'none' : 'sentences'
//             }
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

//   // ------------------------------------------
//   // REUSABLE SELECTION MODAL
//   // ------------------------------------------

//   const renderSelectionModal = ({
//     visible,
//     onClose,
//     title,
//     data,
//     onSelect,
//     isSelected,
//     getLabel,
//     keyExtractor,
//   }) => (
//     <Modal
//       visible={visible}
//       transparent
//       animationType="slide"
//       onRequestClose={onClose}>

//       <Pressable
//         style={styles.modalOverlay}
//         onPress={onClose}>

//         <Pressable
//           style={styles.modalContent}
//           onPress={event => event.stopPropagation()}>

//           {/* HEADER */}

//           <View style={styles.modalHeader}>
//             <Text style={styles.modalTitle}>
//               {title}
//             </Text>

//             <Pressable
//               onPress={onClose}
//               hitSlop={10}>

//               <X size={22} color="#61230F" />
//             </Pressable>
//           </View>

//           {/* OPTIONS */}

//           <FlatList
//             data={data}
//             keyExtractor={keyExtractor}
//             keyboardShouldPersistTaps="handled"
//             renderItem={({item}) => {
//               const selected = isSelected(item);

//               return (
//                 <Pressable
//                   style={styles.modalOption}
//                   onPress={() => {
//                     onSelect(item);
//                     onClose();
//                   }}>

//                   <Text style={styles.modalOptionText}>
//                     {getLabel(item)}
//                   </Text>

//                   {selected && (
//                     <Check
//                       size={19}
//                       color="#600D19"
//                     />
//                   )}
//                 </Pressable>
//               );
//             }}
//           />

//         </Pressable>
//       </Pressable>
//     </Modal>
//   );

//   // ------------------------------------------
//   // MAIN UI
//   // ------------------------------------------

//   return (
//     <View style={styles.container}>

//       {/* SCREEN HEADER */}

//       <ScreenHeader
//         title="Become a community member"
//         navigation={navigation}
//       />

//       <KeyboardAvoidingView
//         style={styles.flex}
//         behavior={
//           Platform.OS === 'ios' ? 'padding' : undefined
//         }>

//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           keyboardShouldPersistTaps="handled"
//           contentContainerStyle={styles.scrollContent}>

//           {/* FULL NAME */}

//           {renderField({
//             name: 'fullName',
//             label: 'Full Name',
//             placeholder: 'Enter your full name',
//             required: true,
//             rules: {
//               required: 'Full name is required',
//               minLength: {
//                 value: 2,
//                 message: 'Enter at least 2 characters',
//               },
//             },
//           })}

//           {/* MOBILE NUMBER */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               Mobile Number
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <View
//               style={[
//                 styles.mobileContainer,
//                 errors.mobile && styles.inputError,
//               ]}>

//               {/* COUNTRY CODE */}

//               <Pressable
//                 style={styles.countrySelector}
//                 onPress={() => setCountryModalVisible(true)}>

//                 <Text style={styles.flag}>
//                   {selectedCountry.flag}
//                 </Text>

//                 <Text style={styles.countryCode}>
//                   {selectedCountry.code}
//                 </Text>

//                 <ChevronDown
//                   size={15}
//                   color="#777777"
//                 />

//               </Pressable>

//               {/* MOBILE INPUT */}

//               <Controller
//                 control={control}
//                 name="mobile"
//                 rules={{
//                   required: 'Mobile number is required',
//                   pattern: {
//                     value: /^[0-9]{10}$/,
//                     message: 'Enter a valid 10-digit mobile number',
//                   },
//                 }}
//                 render={({field: {onChange, onBlur, value}}) => (
//                   <TextInput
//                     style={styles.mobileInput}
//                     value={value}
//                     onChangeText={text =>
//                       onChange(text.replace(/[^0-9]/g, ''))
//                     }
//                     onBlur={onBlur}
//                     placeholder="Enter mobile number"
//                     placeholderTextColor="#999999"
//                     keyboardType="phone-pad"
//                     maxLength={10}
//                   />
//                 )}
//               />

//             </View>

//             {errors.mobile && (
//               <Text style={styles.errorText}>
//                 {errors.mobile.message}
//               </Text>
//             )}
//           </View>

//           {/* EMAIL */}

//           {renderField({
//             name: 'email',
//             label: 'Email Address',
//             placeholder: 'Enter your email address',
//             keyboardType: 'email-address',
//             rules: {
//               pattern: {
//                 value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                 message: 'Enter a valid email address',
//               },
//             },
//           })}

//           {/* DATE OF BIRTH */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               Date of Birth
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <View style={styles.dateContainer}>

//               <CalendarDays
//                 size={moderateScale(19)}
//                 color="#777777"
//               />

//               <Controller
//                 control={control}
//                 name="dob"
//                 rules={{
//                   required: 'Date of birth is required',

//                   validate: value => {
//                     const match = value.match(
//                       /^([0-3]\d)\/([0-1]\d)\/(\d{4})$/,
//                     );

//                     if (!match) {
//                       return 'Use DD/MM/YYYY format';
//                     }

//                     const [, day, month, year] = match;

//                     const date = new Date(
//                       Number(year),
//                       Number(month) - 1,
//                       Number(day),
//                     );

//                     if (
//                       date.getDate() !== Number(day) ||
//                       date.getMonth() !== Number(month) - 1 ||
//                       date.getFullYear() !== Number(year)
//                     ) {
//                       return 'Enter a valid date';
//                     }

//                     if (date > new Date()) {
//                       return 'Date cannot be in the future';
//                     }

//                     return true;
//                   },
//                 }}
//                 render={({field: {onChange, onBlur, value}}) => (
//                   <TextInput
//                     style={styles.dateInput}
//                     value={value}
//                     onChangeText={onChange}
//                     onBlur={onBlur}
//                     placeholder="DD/MM/YYYY"
//                     placeholderTextColor="#999999"
//                     keyboardType="numbers-and-punctuation"
//                     maxLength={10}
//                   />
//                 )}
//               />

//             </View>

//             {errors.dob && (
//               <Text style={styles.errorText}>
//                 {errors.dob.message}
//               </Text>
//             )}
//           </View>

//           {/* GENDER */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               Gender
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <Controller
//               control={control}
//               name="gender"
//               rules={{
//                 required: 'Please select gender',
//               }}
//               render={({field: {value, onChange}}) => (
//                 <View style={styles.genderContainer}>

//                   {['Male', 'Female'].map(item => {
//                     const selected = value === item;

//                     return (
//                       <Pressable
//                         key={item}
//                         style={styles.genderOption}
//                         onPress={() => onChange(item)}
//                         accessibilityRole="radio"
//                         accessibilityState={{
//                           selected,
//                         }}>

//                         <View
//                           style={[
//                             styles.radioOuter,
//                             selected &&
//                               styles.radioOuterSelected,
//                           ]}>

//                           {selected && (
//                             <View style={styles.radioInner} />
//                           )}

//                         </View>

//                         <Text style={styles.genderText}>
//                           {item}
//                         </Text>

//                       </Pressable>
//                     );
//                   })}

//                 </View>
//               )}
//             />

//             {errors.gender && (
//               <Text style={styles.errorText}>
//                 {errors.gender.message}
//               </Text>
//             )}
//           </View>

//           {/* GOTRA */}

//           {renderField({
//             name: 'gotra',
//             label: 'Gotra',
//             placeholder: 'Enter your Gotra',
//             required: true,
//             rules: {
//               required: 'Gotra is required',
//             },
//           })}

//           {/* NATIVE PLACE */}

//           {renderField({
//             name: 'nativePlace',
//             label: 'Native Place',
//             placeholder: 'Enter your native place',
//           })}

//           {/* STATE */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               State
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <Pressable
//               style={[
//                 styles.dropdown,
//                 errors.state && styles.inputError,
//               ]}
//               onPress={() => setStateModalVisible(true)}>

//               <Text
//                 style={[
//                   styles.dropdownText,
//                   !selectedState && styles.placeholderText,
//                 ]}>

//                 {selectedState || 'Select State'}

//               </Text>

//               <ChevronDown
//                 size={moderateScale(19)}
//                 color="#777777"
//               />

//             </Pressable>

//             {errors.state && (
//               <Text style={styles.errorText}>
//                 {errors.state.message}
//               </Text>
//             )}
//           </View>

//           {/* CITY */}

//           {renderField({
//             name: 'city',
//             label: 'City',
//             placeholder: 'Enter your city',
//             required: true,
//             rules: {
//               required: 'City is required',
//             },
//           })}

//           {/* TERMS AND CONDITIONS */}

//           <View style={styles.termsContainer}>

//             <Pressable
//               style={[
//                 styles.checkbox,
//                 acceptedTerms && styles.checkboxChecked,
//               ]}
//               onPress={() =>
//                 setAcceptedTerms(previous => !previous)
//               }
//               accessibilityRole="checkbox"
//               accessibilityState={{
//                 checked: acceptedTerms,
//               }}>

//               {acceptedTerms && (
//                 <Check
//                   size={moderateScale(15)}
//                   color="#FFFFFF"
//                   strokeWidth={3}
//                 />
//               )}

//             </Pressable>

//             <Text style={styles.termsText}>
//               I agree to the{' '}

//               <Text
//                 style={styles.termsLink}
//                 onPress={() =>
//                   Alert.alert(
//                     'Terms & Conditions',
//                     'Connect your Terms & Conditions screen here.',
//                   )
//                 }>

//                 Terms & Conditions

//               </Text>

//               {' '}and{' '}

//               <Text
//                 style={styles.termsLink}
//                 onPress={() =>
//                   Alert.alert(
//                     'Privacy Policy',
//                     'Connect your Privacy Policy screen here.',
//                   )
//                 }>

//                 Privacy Policy

//               </Text>
//               .
//             </Text>

//           </View>

//           {/* SUBMIT BUTTON */}

//           <Pressable
//             style={({pressed}) => [
//               styles.submitButton,
//               pressed && styles.submitPressed,
//             ]}
//             onPress={handleSubmit(onSubmit)}>

//             <Text style={styles.submitText}>
//               Submit
//             </Text>

//           </Pressable>

//         </ScrollView>

//       </KeyboardAvoidingView>

//       {/* ---------------------------------- */}
//       {/* COUNTRY SELECTION MODAL */}
//       {/* ---------------------------------- */}

//       {renderSelectionModal({
//         visible: countryModalVisible,

//         onClose: () => setCountryModalVisible(false),

//         title: 'Select Country',

//         data: COUNTRY_CODES,

//         onSelect: setSelectedCountry,

//         isSelected: item =>
//           selectedCountry.label === item.label &&
//           selectedCountry.code === item.code,

//         getLabel: item =>
//           `${item.flag}  ${item.label} (${item.code})`,

//         keyExtractor: item =>
//           `${item.label}-${item.code}`,
//       })}

//       {/* ---------------------------------- */}
//       {/* STATE SELECTION MODAL */}
//       {/* ---------------------------------- */}

//       {renderSelectionModal({
//         visible: stateModalVisible,

//         onClose: () => setStateModalVisible(false),

//         title: 'Select State',

//         data: STATES,

//         onSelect: item =>
//           setValue('state', item, {
//             shouldValidate: true,
//             shouldDirty: true,
//           }),

//         isSelected: item => selectedState === item,

//         getLabel: item => item,

//         keyExtractor: item => item,
//       })}

//       {/* ---------------------------------- */}
//       {/* SUCCESS / THANK YOU MODAL */}
//       {/* ---------------------------------- */}

//       <Modal
//         visible={successModalVisible}
//         transparent
//         animationType="fade"
//         statusBarTranslucent
//         onRequestClose={closeSuccessModal}>

//         <View style={styles.successOverlay}>

//           <View style={styles.successModal}>

//             {/* HEADER */}

//             <View style={styles.successHeader}>

//               <View style={styles.successHeaderContent}>

//                 <Text style={styles.communityLabel}>
//                   BRAHMIN COMMUNITY
//                 </Text>

//                 <Text style={styles.successHeading}>
//                   Thank You!
//                 </Text>

//                 <Text style={styles.successSubheading}>
//                   Your membership application has been submitted.
//                 </Text>

//               </View>

//               {/* CLOSE BUTTON */}

//               <Pressable
//                 style={styles.closeButton}
//                 onPress={closeSuccessModal}
//                 hitSlop={10}>

//                 <X
//                   size={20}
//                   color="#FFFFFF"
//                 />

//               </Pressable>

//             </View>

//             {/* BODY */}

//             <View style={styles.successBody}>

//               {/* SUCCESS ICON */}

//               <View style={styles.successIconContainer}>

//                 <Check
//                   size={38}
//                   color="#087A50"
//                   strokeWidth={2.5}
//                 />

//               </View>

//               {/* SUCCESS TITLE */}

//               <Text style={styles.receivedTitle}>
//                 We've received your request
//               </Text>

//               {/* DESCRIPTION */}

//               <Text style={styles.receivedDescription}>
//                 Thank you for applying to join the Brahmin Community.
//                 Our committee will review your details and contact you
//                 within 2–3 business days.
//               </Text>

//               {/* APPLICATION DETAILS */}

//               <View style={styles.applicationDetails}>

//                 {/* REFERENCE ID */}

//                 <View style={styles.detailRow}>

//                   <Text style={styles.detailLabel}>
//                     Reference ID
//                   </Text>

//                   <Text style={styles.detailValue}>
//                     #{referenceId}
//                   </Text>

//                 </View>

//                 <View style={styles.detailDivider} />

//                 {/* APPLICATION STATUS */}

//                 <View style={styles.detailRow}>

//                   <Text style={styles.detailLabel}>
//                     Application Status
//                   </Text>

//                   <View style={styles.statusBadge}>

//                     <View style={styles.statusDot} />

//                     <Text style={styles.statusText}>
//                       Under Review
//                     </Text>

//                   </View>

//                 </View>

//               </View>

//               {/* DONE BUTTON */}

//               <Pressable
//                 style={({pressed}) => [
//                   styles.successDoneButton,
//                   pressed && styles.submitPressed,
//                 ]}
//                 onPress={handleDone}>

//                 <Text style={styles.successDoneText}>
//                   Done
//                 </Text>

//               </Pressable>

//             </View>

//           </View>

//         </View>

//       </Modal>

//     </View>
//   );
// };

// export default MemberRegistrationScreen;

// // ------------------------------------------
// // STYLES
// // ------------------------------------------

// const styles = StyleSheet.create(theme => ({

//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   flex: {
//     flex: 1,
//   },

//   scrollContent: {
//     paddingHorizontal: moderateScale(16),
//     paddingTop: moderateScale(12),
//     paddingBottom: moderateScale(30),
//   },

//   fieldContainer: {
//     marginBottom: moderateScale(15),
//   },

//   label: {
//     fontFamily: theme.typography.fontFamily.medium,
//     fontSize: fontSize(13),
//     color: theme.colors.text,
//     marginBottom: moderateScale(6),
//   },

//   required: {
//     color: '#B3261E',
//   },

//   input: {
//     fontFamily: theme.typography.fontFamily.regular,
//     height: moderateScale(45),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     backgroundColor: '#FFFFFF',
//     paddingHorizontal: moderateScale(12),
//     fontSize: fontSize(14),
//     color: '#333333',
//     borderRadius: 0,
//   },

//   inputError: {
//     borderColor: '#C62828',
//   },

//   errorText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: '#C62828',
//     fontSize: fontSize(11),
//     marginTop: moderateScale(4),
//   },

//   // ----------------------------------------
//   // MOBILE
//   // ----------------------------------------

//   mobileContainer: {
//     height: moderateScale(45),
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//   },

//   countrySelector: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(9),
//     height: '100%',
//     borderRightWidth: 1,
//     borderRightColor: theme.colors.border,
//     gap: moderateScale(5),
//   },

//   flag: {
//     fontSize: fontSize(16),
//   },

//   countryCode: {
//     fontFamily: theme.typography.fontFamily.medium,
//     color: '#444444',
//     fontSize: fontSize(13),
//   },

//   mobileInput: {
//     fontFamily: theme.typography.fontFamily.regular,
//     flex: 1,
//     height: '100%',
//     paddingHorizontal: moderateScale(10),
//     color: '#333333',
//     fontSize: fontSize(14),
//   },

//   // ----------------------------------------
//   // DATE OF BIRTH
//   // ----------------------------------------

//   dateContainer: {
//     height: moderateScale(45),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     backgroundColor: '#FFFFFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(12),
//     gap: moderateScale(10),
//   },

//   dateInput: {
//     fontFamily: theme.typography.fontFamily.regular,
//     flex: 1,
//     height: '100%',
//     color: '#333333',
//     fontSize: fontSize(14),
//   },

//   // ----------------------------------------
//   // GENDER
//   // ----------------------------------------

//   genderContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(25),
//     paddingVertical: moderateScale(3),
//   },

//   genderOption: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(7),
//     paddingVertical: moderateScale(3),
//   },

//   radioOuter: {
//     width: moderateScale(22),
//     height: moderateScale(22),
//     borderRadius: moderateScale(11),
//     borderWidth: 1.5,
//     borderColor: '#BDBDBD',
//     backgroundColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   radioOuterSelected: {
//     backgroundColor: '#700F18',
//     borderColor: '#700F18',
//   },

//   radioInner: {
//     width: moderateScale(8),
//     height: moderateScale(8),
//     borderRadius: moderateScale(4),
//     backgroundColor: '#FFFFFF',
//   },

//   genderText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },

//   // ----------------------------------------
//   // STATE DROPDOWN
//   // ----------------------------------------

//   dropdown: {
//     height: moderateScale(45),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: moderateScale(12),
//   },

//   dropdownText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     color: '#333333',
//   },

//   placeholderText: {
//     color: '#999999',
//   },

//   // ----------------------------------------
//   // TERMS
//   // ----------------------------------------

//   termsContainer: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     marginTop: moderateScale(2),
//     marginBottom: moderateScale(23),
//     gap: moderateScale(9),
//   },

//   checkbox: {
//     width: moderateScale(19),
//     height: moderateScale(19),
//     borderWidth: 1.5,
//     borderColor: '#600D19',
//     borderRadius: moderateScale(3),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   checkboxChecked: {
//     backgroundColor: '#600D19',
//   },

//   termsText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     flex: 1,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(19),
//     color: '#555555',
//   },

//   termsLink: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: '#61230F',
//     textDecorationLine: 'underline',
//   },

//   // ----------------------------------------
//   // SUBMIT BUTTON
//   // ----------------------------------------

//   submitButton: {
//     height: moderateScale(46),
//     backgroundColor: '#700F18',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: moderateScale(5),
//   },

//   submitPressed: {
//     opacity: 0.8,
//   },

//   submitText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: '#FFFFFF',
//     fontSize: fontSize(15),
//   },

//   // ----------------------------------------
//   // COUNTRY / STATE SELECTION MODALS
//   // ----------------------------------------

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.45)',
//     justifyContent: 'flex-end',
//   },

//   modalContent: {
//     backgroundColor: theme.colors.background,
//     borderTopLeftRadius: moderateScale(18),
//     borderTopRightRadius: moderateScale(18),
//     maxHeight: '70%',
//     paddingBottom: moderateScale(20),
//   },

//   modalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: moderateScale(18),
//     borderBottomWidth: 1,
//     borderBottomColor: theme.colors.border,
//   },

//   modalTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(17),
//     color: '#61230F',
//   },

//   modalOption: {
//     minHeight: moderateScale(48),
//     paddingHorizontal: moderateScale(18),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderBottomWidth: 1,
//     borderBottomColor: theme.colors.border,
//   },

//   modalOptionText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },

//   // ========================================
//   // SUCCESS / THANK YOU MODAL
//   // ========================================

//   // OVERLAY

//   successOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.45)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(2),
//   },

//   successModal: {
//     width: '100%',
//     maxWidth: moderateScale(500),
//     backgroundColor: '#F8F3EF',
//     borderRadius: moderateScale(10),
//     overflow: 'hidden',
//   },

//   // HEADER

//   successHeader: {
//     backgroundColor: '#60210D',
//     minHeight: moderateScale(130),
//     paddingHorizontal: moderateScale(30),
//     paddingVertical: moderateScale(23),
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//   },

//   successHeaderContent: {
//     flex: 1,
//   },

//   communityLabel: {
//     fontFamily: theme.typography.fontFamily.medium,
//     fontSize: fontSize(11),
//     letterSpacing: 1.5,
//     color: '#E9CFC0',
//     marginBottom: moderateScale(12),
//   },

//   successHeading: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(24),
//     color: '#FFFFFF',
//     marginBottom: moderateScale(7),
//   },

//   successSubheading: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(13),
//     color: '#E8D5CB',
//     lineHeight: moderateScale(20),
//   },

//   closeButton: {
//     width: moderateScale(39),
//     height: moderateScale(39),
//     borderRadius: moderateScale(22),
//     backgroundColor: 'rgba(255,255,255,0.16)',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginLeft: moderateScale(10),
//   },

//   // BODY

//   successBody: {
//     paddingHorizontal: moderateScale(30),
//     paddingTop: moderateScale(28),
//     paddingBottom: moderateScale(25),
//     alignItems: 'center',
//   },

//   // SUCCESS ICON

//   successIconContainer: {
//     width: moderateScale(67),
//     height: moderateScale(67),
//     borderRadius: moderateScale(35),
//     backgroundColor: '#CFF8E8',
//     borderWidth: moderateScale(3),
//     borderColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: moderateScale(23),
//   },

//   // SUCCESS MESSAGE

//   receivedTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(18),
//     color: '#222222',
//     textAlign: 'center',
//     marginBottom: moderateScale(10),
//   },

//   receivedDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(13),
//     color: '#66605C',
//     lineHeight: moderateScale(21),
//     textAlign: 'center',
//     marginBottom: moderateScale(25),
//   },

//   // APPLICATION DETAILS

//   applicationDetails: {
//     width: '100%',
//     backgroundColor: '#FFFFFF',
//     borderRadius: moderateScale(10),
//     borderWidth: 1,
//     borderColor: '#E9E3DD',
//     paddingHorizontal: moderateScale(16),
//     paddingVertical: moderateScale(8),
//     marginBottom: moderateScale(23),
//   },

//   detailRow: {
//     minHeight: moderateScale(43),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   detailLabel: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     color: '#777777',
//   },

//   detailValue: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     fontSize: fontSize(12),
//     color: '#222222',
//   },

//   detailDivider: {
//     height: 1,
//     backgroundColor: '#EEEEEE',
//   },

//   // STATUS BADGE

//   statusBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(6),
//     backgroundColor: '#FFFBEB',
//     borderWidth: 1,
//     borderColor: '#F5E8A8',
//     borderRadius: moderateScale(20),
//     paddingHorizontal: moderateScale(10),
//     paddingVertical: moderateScale(5),
//   },

//   statusDot: {
//     width: moderateScale(6),
//     height: moderateScale(6),
//     borderRadius: moderateScale(4),
//     backgroundColor: '#D88A00',
//   },

//   statusText: {
//     fontFamily: theme.typography.fontFamily.medium,
//     fontSize: fontSize(10),
//     color: '#92500D',
//   },

//   // DONE BUTTON

//   successDoneButton: {
//     width: '100%',
//     height: moderateScale(47),
//     backgroundColor: '#60210D',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: moderateScale(7),
//   },

//   successDoneText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     fontSize: fontSize(15),
//     color: '#FFFFFF',
//   },

// }));




















// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   ScrollView,
//   Modal,
//   FlatList,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';

// import {Controller, useForm} from 'react-hook-form';

// import {
//   CalendarDays,
//   Check,
//   ChevronDown,
//   X,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import ScreenHeader from '../../components/common/ScreenHeader';

// // ------------------------------------------
// // DATA
// // ------------------------------------------

// const STATES = [
//   'Andhra Pradesh',
//   'Arunachal Pradesh',
//   'Assam',
//   'Bihar',
//   'Chhattisgarh',
//   'Delhi',
//   'Goa',
//   'Gujarat',
//   'Haryana',
//   'Himachal Pradesh',
//   'Jharkhand',
//   'Karnataka',
//   'Kerala',
//   'Madhya Pradesh',
//   'Maharashtra',
//   'Manipur',
//   'Meghalaya',
//   'Mizoram',
//   'Nagaland',
//   'Odisha',
//   'Punjab',
//   'Rajasthan',
//   'Sikkim',
//   'Tamil Nadu',
//   'Telangana',
//   'Tripura',
//   'Uttar Pradesh',
//   'Uttarakhand',
//   'West Bengal',
// ];

// const COUNTRY_CODES = [
//   {label: 'India', code: '+91', flag: '🇮🇳'},
//   {label: 'United States', code: '+1', flag: '🇺🇸'},
//   {label: 'United Kingdom', code: '+44', flag: '🇬🇧'},
//   {label: 'Canada', code: '+1', flag: '🇨🇦'},
//   {label: 'Australia', code: '+61', flag: '🇦🇺'},
// ];

// // ------------------------------------------
// // SCREEN
// // ------------------------------------------

// const MemberRegistrationScreen = ({navigation}) => {
//   const [selectedCountry, setSelectedCountry] = useState(
//     COUNTRY_CODES[0],
//   );

//   const [countryModalVisible, setCountryModalVisible] =
//     useState(false);

//   const [stateModalVisible, setStateModalVisible] =
//     useState(false);

//   const [acceptedTerms, setAcceptedTerms] = useState(false);

//   const {
//     control,
//     handleSubmit,
//     setValue,
//     watch,
//     formState: {errors},
//   } = useForm({
//     defaultValues: {
//       fullName: '',
//       mobile: '',
//       email: '',
//       dob: '',
//       gender: 'Male',
//       gotra: '',
//       nativePlace: '',
//       state: '',
//       city: '',
//     },
//     mode: 'onTouched',
//   });

//   const selectedState = watch('state');

//   // ------------------------------------------
//   // FORM SUBMISSION
//   // ------------------------------------------

//   const onSubmit = data => {
//     if (!acceptedTerms) {
//       Alert.alert(
//         'Terms Required',
//         'Please accept the Terms & Conditions and Privacy Policy.',
//       );
//       return;
//     }

//     const registrationData = {
//       ...data,
//       countryCode: selectedCountry.code,
//     };

//     console.log('Member Registration:', registrationData);

//     Alert.alert(
//       'Registration Successful',
//       'Your registration details have been submitted successfully.',
//       [
//         {
//           text: 'OK',
//           onPress: () => navigation.goBack(),
//         },
//       ],
//     );
//   };

//   // ------------------------------------------
//   // REUSABLE TEXT FIELD
//   // ------------------------------------------

//   const renderField = ({
//     name,
//     label,
//     placeholder,
//     required = false,
//     keyboardType = 'default',
//     rules = {},
//     maxLength,
//   }) => (
//     <View style={styles.fieldContainer}>
//       <Text style={styles.label}>
//         {label}
//         {required && (
//           <Text style={styles.required}> *</Text>
//         )}
//       </Text>

//       <Controller
//         control={control}
//         name={name}
//         rules={rules}
//         render={({field: {onChange, onBlur, value}}) => (
//           <TextInput
//             style={[
//               styles.input,
//               errors[name] && styles.inputError,
//             ]}
//             value={value}
//             onChangeText={onChange}
//             onBlur={onBlur}
//             placeholder={placeholder}
//             placeholderTextColor="#999999"
//             keyboardType={keyboardType}
//             maxLength={maxLength}
//             autoCapitalize={
//               name === 'email' ? 'none' : 'sentences'
//             }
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

//   // ------------------------------------------
//   // REUSABLE SELECTION MODAL
//   // ------------------------------------------

//   const renderSelectionModal = ({
//     visible,
//     onClose,
//     title,
//     data,
//     onSelect,
//     isSelected,
//     getLabel,
//     keyExtractor,
//   }) => (
//     <Modal
//       visible={visible}
//       transparent
//       animationType="slide"
//       onRequestClose={onClose}>

//       <Pressable
//         style={styles.modalOverlay}
//         onPress={onClose}>

//         <Pressable
//           style={styles.modalContent}
//           onPress={event => event.stopPropagation()}>

//           <View style={styles.modalHeader}>
//             <Text style={styles.modalTitle}>
//               {title}
//             </Text>

//             <Pressable
//               onPress={onClose}
//               hitSlop={10}>
//               <X size={22} color="#61230F" />
//             </Pressable>
//           </View>

//           <FlatList
//             data={data}
//             keyExtractor={keyExtractor}
//             keyboardShouldPersistTaps="handled"
//             renderItem={({item}) => {
//               const selected = isSelected(item);

//               return (
//                 <Pressable
//                   style={styles.modalOption}
//                   onPress={() => {
//                     onSelect(item);
//                     onClose();
//                   }}>

//                   <Text style={styles.modalOptionText}>
//                     {getLabel(item)}
//                   </Text>

//                   {selected && (
//                     <Check
//                       size={19}
//                       color="#600D19"
//                     />
//                   )}
//                 </Pressable>
//               );
//             }}
//           />
//         </Pressable>
//       </Pressable>
//     </Modal>
//   );

//   // ------------------------------------------
//   // MAIN UI
//   // ------------------------------------------

//   return (
//     <View style={styles.container}>
//       <ScreenHeader
//         title="Become a community member"
//         navigation={navigation}
//       />

//       <KeyboardAvoidingView
//         style={styles.flex}
//         behavior={
//           Platform.OS === 'ios' ? 'padding' : undefined
//         }>

//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           keyboardShouldPersistTaps="handled"
//           contentContainerStyle={styles.scrollContent}>

//           {/* FULL NAME */}

//           {renderField({
//             name: 'fullName',
//             label: 'Full Name',
//             placeholder: 'Enter your full name',
//             required: true,
//             rules: {
//               required: 'Full name is required',
//               minLength: {
//                 value: 2,
//                 message: 'Enter at least 2 characters',
//               },
//             },
//           })}

//           {/* MOBILE NUMBER */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               Mobile Number
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <View
//               style={[
//                 styles.mobileContainer,
//                 errors.mobile && styles.inputError,
//               ]}>

//               <Pressable
//                 style={styles.countrySelector}
//                 onPress={() => setCountryModalVisible(true)}>

//                 <Text style={styles.flag}>
//                   {selectedCountry.flag}
//                 </Text>

//                 <Text style={styles.countryCode}>
//                   {selectedCountry.code}
//                 </Text>

//                 <ChevronDown
//                   size={15}
//                   color="#777777"
//                 />
//               </Pressable>

//               <Controller
//                 control={control}
//                 name="mobile"
//                 rules={{
//                   required: 'Mobile number is required',
//                   pattern: {
//                     value: /^[0-9]{10}$/,
//                     message: 'Enter a valid 10-digit mobile number',
//                   },
//                 }}
//                 render={({field: {onChange, onBlur, value}}) => (
//                   <TextInput
//                     style={styles.mobileInput}
//                     value={value}
//                     onChangeText={text =>
//                       onChange(text.replace(/[^0-9]/g, ''))
//                     }
//                     onBlur={onBlur}
//                     placeholder="Enter mobile number"
//                     placeholderTextColor="#999999"
//                     keyboardType="phone-pad"
//                     maxLength={10}
//                   />
//                 )}
//               />
//             </View>

//             {errors.mobile && (
//               <Text style={styles.errorText}>
//                 {errors.mobile.message}
//               </Text>
//             )}
//           </View>

//           {/* EMAIL */}

//           {renderField({
//             name: 'email',
//             label: 'Email Address',
//             placeholder: 'Enter your email address',
//             keyboardType: 'email-address',
//             rules: {
//               pattern: {
//                 value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                 message: 'Enter a valid email address',
//               },
//             },
//           })}

//           {/* DATE OF BIRTH */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               Date of Birth
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <View style={styles.dateContainer}>
//               <CalendarDays
//                 size={moderateScale(19)}
//                 color="#777777"
//               />

//               <Controller
//                 control={control}
//                 name="dob"
//                 rules={{
//                   required: 'Date of birth is required',
//                   validate: value => {
//                     const match = value.match(
//                       /^([0-3]\d)\/([0-1]\d)\/(\d{4})$/,
//                     );

//                     if (!match) {
//                       return 'Use DD/MM/YYYY format';
//                     }

//                     const [, day, month, year] = match;

//                     const date = new Date(
//                       Number(year),
//                       Number(month) - 1,
//                       Number(day),
//                     );

//                     if (
//                       date.getDate() !== Number(day) ||
//                       date.getMonth() !== Number(month) - 1 ||
//                       date.getFullYear() !== Number(year)
//                     ) {
//                       return 'Enter a valid date';
//                     }

//                     if (date > new Date()) {
//                       return 'Date cannot be in the future';
//                     }

//                     return true;
//                   },
//                 }}
//                 render={({field: {onChange, onBlur, value}}) => (
//                   <TextInput
//                     style={styles.dateInput}
//                     value={value}
//                     onChangeText={onChange}
//                     onBlur={onBlur}
//                     placeholder="DD/MM/YYYY"
//                     placeholderTextColor="#999999"
//                     keyboardType="numbers-and-punctuation"
//                     maxLength={10}
//                   />
//                 )}
//               />
//             </View>

//             {errors.dob && (
//               <Text style={styles.errorText}>
//                 {errors.dob.message}
//               </Text>
//             )}
//           </View>

//           {/* GENDER */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               Gender
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <Controller
//               control={control}
//               name="gender"
//               rules={{
//                 required: 'Please select gender',
//               }}
//               render={({field: {value, onChange}}) => (
//                 <View style={styles.genderContainer}>
//                   {['Male', 'Female'].map(item => {
//                     const selected = value === item;

//                     return (
//                       <Pressable
//                         key={item}
//                         style={styles.genderOption}
//                         onPress={() => onChange(item)}
//                         accessibilityRole="radio"
//                         accessibilityState={{
//                           selected,
//                         }}>

//                         <View
//                           style={[
//                             styles.radioOuter,
//                             selected &&
//                               styles.radioOuterSelected,
//                           ]}>

//                           {selected && (
//                             <View style={styles.radioInner} />
//                           )}
//                         </View>

//                         <Text style={styles.genderText}>
//                           {item}
//                         </Text>
//                       </Pressable>
//                     );
//                   })}
//                 </View>
//               )}
//             />

//             {errors.gender && (
//               <Text style={styles.errorText}>
//                 {errors.gender.message}
//               </Text>
//             )}
//           </View>

//           {/* GOTRA */}

//           {renderField({
//             name: 'gotra',
//             label: 'Gotra',
//             placeholder: 'Enter your Gotra',
//             required: true,
//             rules: {
//               required: 'Gotra is required',
//             },
//           })}

//           {/* NATIVE PLACE */}

//           {renderField({
//             name: 'nativePlace',
//             label: 'Native Place',
//             placeholder: 'Enter your native place',
//           })}

//           {/* STATE */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               State
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <Pressable
//               style={[
//                 styles.dropdown,
//                 errors.state && styles.inputError,
//               ]}
//               onPress={() => setStateModalVisible(true)}>

//               <Text
//                 style={[
//                   styles.dropdownText,
//                   !selectedState && styles.placeholderText,
//                 ]}>
//                 {selectedState || 'Select State'}
//               </Text>

//               <ChevronDown
//                 size={moderateScale(19)}
//                 color="#777777"
//               />
//             </Pressable>

//             {errors.state && (
//               <Text style={styles.errorText}>
//                 {errors.state.message}
//               </Text>
//             )}
//           </View>

//           {/* CITY */}

//           {renderField({
//             name: 'city',
//             label: 'City',
//             placeholder: 'Enter your city',
//             required: true,
//             rules: {
//               required: 'City is required',
//             },
//           })}

//           {/* TERMS AND CONDITIONS */}

//           <View style={styles.termsContainer}>
//             <Pressable
//               style={[
//                 styles.checkbox,
//                 acceptedTerms && styles.checkboxChecked,
//               ]}
//               onPress={() =>
//                 setAcceptedTerms(previous => !previous)
//               }
//               accessibilityRole="checkbox"
//               accessibilityState={{
//                 checked: acceptedTerms,
//               }}>

//               {acceptedTerms && (
//                 <Check
//                   size={moderateScale(15)}
//                   color="#FFFFFF"
//                   strokeWidth={3}
//                 />
//               )}
//             </Pressable>

//             <Text style={styles.termsText}>
//               I agree to the{' '}

//               <Text
//                 style={styles.termsLink}
//                 onPress={() =>
//                   Alert.alert(
//                     'Terms & Conditions',
//                     'Connect your Terms & Conditions screen here.',
//                   )
//                 }>
//                 Terms & Conditions
//               </Text>

//               {' '}and{' '}

//               <Text
//                 style={styles.termsLink}
//                 onPress={() =>
//                   Alert.alert(
//                     'Privacy Policy',
//                     'Connect your Privacy Policy screen here.',
//                   )
//                 }>
//                 Privacy Policy
//               </Text>
//               .
//             </Text>
//           </View>

//           {/* SUBMIT BUTTON */}

//           <Pressable
//             style={({pressed}) => [
//               styles.submitButton,
//               pressed && styles.submitPressed,
//             ]}
//             onPress={handleSubmit(onSubmit)}>

//             <Text style={styles.submitText}>
//               Submit
//             </Text>
//           </Pressable>

//         </ScrollView>
//       </KeyboardAvoidingView>

//       {/* COUNTRY SELECTION MODAL */}

//       {renderSelectionModal({
//         visible: countryModalVisible,
//         onClose: () => setCountryModalVisible(false),
//         title: 'Select Country',
//         data: COUNTRY_CODES,
//         onSelect: setSelectedCountry,
//         isSelected: item =>
//           selectedCountry.label === item.label &&
//           selectedCountry.code === item.code,
//         getLabel: item =>
//           `${item.flag}  ${item.label} (${item.code})`,
//         keyExtractor: item =>
//           `${item.label}-${item.code}`,
//       })}

//       {/* STATE SELECTION MODAL */}

//       {renderSelectionModal({
//         visible: stateModalVisible,
//         onClose: () => setStateModalVisible(false),
//         title: 'Select State',
//         data: STATES,
//         onSelect: item =>
//           setValue('state', item, {
//             shouldValidate: true,
//             shouldDirty: true,
//           }),
//         isSelected: item => selectedState === item,
//         getLabel: item => item,
//         keyExtractor: item => item,
//       })}
//     </View>
//   );
// };

// export default MemberRegistrationScreen;

// // ------------------------------------------
// // STYLES
// // ------------------------------------------

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   flex: {
//     flex: 1,
//   },

//   scrollContent: {
//     paddingHorizontal: moderateScale(16),
//     paddingTop: moderateScale(12),
//     paddingBottom: moderateScale(30),
//   },

//   fieldContainer: {
//     marginBottom: moderateScale(15),
//   },

//   label: {
//     fontFamily: theme.typography.fontFamily.medium,
//     fontSize: fontSize(13),
//     color: theme.colors.text,
//     marginBottom: moderateScale(6),
//   },

//   required: {
//     color: '#B3261E',
//   },

//   input: {
//     fontFamily: theme.typography.fontFamily.regular,
//     height: moderateScale(45),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     backgroundColor: '#FFFFFF',
//     paddingHorizontal: moderateScale(12),
//     fontSize: fontSize(14),
//     color: '#333333',
//     borderRadius: 0,
//   },

//   inputError: {
//     borderColor: '#C62828',
//   },

//   errorText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: '#C62828',
//     fontSize: fontSize(11),
//     marginTop: moderateScale(4),
//   },

//   // MOBILE

//   mobileContainer: {
//     height: moderateScale(45),
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//   },

//   countrySelector: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(9),
//     height: '100%',
//     borderRightWidth: 1,
//     borderRightColor: theme.colors.border,
//     gap: moderateScale(5),
//   },

//   flag: {
//     fontSize: fontSize(16),
//   },

//   countryCode: {
//     fontFamily: theme.typography.fontFamily.medium,
//     color: '#444444',
//     fontSize: fontSize(13),
//   },

//   mobileInput: {
//     fontFamily: theme.typography.fontFamily.regular,
//     flex: 1,
//     height: '100%',
//     paddingHorizontal: moderateScale(10),
//     color: '#333333',
//     fontSize: fontSize(14),
//   },

//   // DATE OF BIRTH

//   dateContainer: {
//     height: moderateScale(45),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     backgroundColor: '#FFFFFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(12),
//     gap: moderateScale(10),
//   },

//   dateInput: {
//     fontFamily: theme.typography.fontFamily.regular,
//     flex: 1,
//     height: '100%',
//     color: '#333333',
//     fontSize: fontSize(14),
//   },

//   // GENDER

//   genderContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(25),
//     paddingVertical: moderateScale(3),
//   },

//   genderOption: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(7),
//     paddingVertical: moderateScale(3),
//   },

//   radioOuter: {
//     width: moderateScale(22),
//     height: moderateScale(22),
//     borderRadius: moderateScale(11),
//     borderWidth: 1.5,
//     borderColor: '#BDBDBD',
//     backgroundColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   radioOuterSelected: {
//     backgroundColor: '#700F18',
//     borderColor: '#700F18',
//   },

//   radioInner: {
//     width: moderateScale(8),
//     height: moderateScale(8),
//     borderRadius: moderateScale(4),
//     backgroundColor: '#FFFFFF',
//   },

//   genderText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },

//   // STATE DROPDOWN

//   dropdown: {
//     height: moderateScale(45),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: moderateScale(12),
//   },

//   dropdownText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     color: '#333333',
//   },

//   placeholderText: {
//     color: '#999999',
//   },

//   // TERMS

//   termsContainer: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     marginTop: moderateScale(2),
//     marginBottom: moderateScale(23),
//     gap: moderateScale(9),
//   },

//   checkbox: {
//     width: moderateScale(19),
//     height: moderateScale(19),
//     borderWidth: 1.5,
//     borderColor: '#600D19',
//     borderRadius: moderateScale(3),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   checkboxChecked: {
//     backgroundColor: '#600D19',
//   },

//   termsText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     flex: 1,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(19),
//     color: '#555555',
//   },

//   termsLink: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: '#61230F',
//     textDecorationLine: 'underline',
//   },

//   // SUBMIT

//   submitButton: {
//     height: moderateScale(46),
//     backgroundColor: '#700F18',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: moderateScale(5),
//   },

//   submitPressed: {
//     opacity: 0.8,
//   },

//   submitText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: '#FFFFFF',
//     fontSize: fontSize(15),
//   },

//   // MODALS

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.45)',
//     justifyContent: 'flex-end',
//   },

//   modalContent: {
//     backgroundColor: theme.colors.background,
//     borderTopLeftRadius: moderateScale(18),
//     borderTopRightRadius: moderateScale(18),
//     maxHeight: '70%',
//     paddingBottom: moderateScale(20),
//   },

//   modalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: moderateScale(18),
//     borderBottomWidth: 1,
//     borderBottomColor: theme.colors.border,
//   },

//   modalTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(17),
//     color: '#61230F',
//   },

//   modalOption: {
//     minHeight: moderateScale(48),
//     paddingHorizontal: moderateScale(18),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderBottomWidth: 1,
//     borderBottomColor: theme.colors.border,
//   },

//   modalOptionText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },
// }));










// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   ScrollView,
//   Modal,
//   FlatList,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
// } from 'react-native';

// import {Controller, useForm} from 'react-hook-form';

// import {
//   CalendarDays,
//   Check,
//   ChevronDown,
//   X,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import ScreenHeader from '../../components/common/ScreenHeader';

// // ------------------------------------------
// // DATA
// // ------------------------------------------

// const STATES = [
//   'Andhra Pradesh',
//   'Arunachal Pradesh',
//   'Assam',
//   'Bihar',
//   'Chhattisgarh',
//   'Delhi',
//   'Goa',
//   'Gujarat',
//   'Haryana',
//   'Himachal Pradesh',
//   'Jharkhand',
//   'Karnataka',
//   'Kerala',
//   'Madhya Pradesh',
//   'Maharashtra',
//   'Manipur',
//   'Meghalaya',
//   'Mizoram',
//   'Nagaland',
//   'Odisha',
//   'Punjab',
//   'Rajasthan',
//   'Sikkim',
//   'Tamil Nadu',
//   'Telangana',
//   'Tripura',
//   'Uttar Pradesh',
//   'Uttarakhand',
//   'West Bengal',
// ];

// const COUNTRY_CODES = [
//   {label: 'India', code: '+91', flag: '🇮🇳'},
//   {label: 'United States', code: '+1', flag: '🇺🇸'},
//   {label: 'United Kingdom', code: '+44', flag: '🇬🇧'},
//   {label: 'Canada', code: '+1', flag: '🇨🇦'},
//   {label: 'Australia', code: '+61', flag: '🇦🇺'},
// ];

// // ------------------------------------------
// // SCREEN
// // ------------------------------------------

// const MemberRegistrationScreen = ({navigation}) => {
//   const [selectedCountry, setSelectedCountry] = useState(
//     COUNTRY_CODES[0],
//   );

//   const [countryModalVisible, setCountryModalVisible] =
//     useState(false);

//   const [stateModalVisible, setStateModalVisible] =
//     useState(false);

//   const [acceptedTerms, setAcceptedTerms] = useState(false);

//   const {
//     control,
//     handleSubmit,
//     setValue,
//     watch,
//     formState: {errors},
//   } = useForm({
//     defaultValues: {
//       fullName: '',
//       mobile: '',
//       email: '',
//       dob: '',
//       gender: 'Male',
//       gotra: '',
//       nativePlace: '',
//       state: '',
//       city: '',
//     },
//     mode: 'onTouched',
//   });

//   const selectedState = watch('state');

//   // ------------------------------------------
//   // FORM SUBMISSION
//   // ------------------------------------------

//   const onSubmit = data => {
//     if (!acceptedTerms) {
//       Alert.alert(
//         'Terms Required',
//         'Please accept the Terms & Conditions and Privacy Policy.',
//       );
//       return;
//     }

//     const registrationData = {
//       ...data,
//       countryCode: selectedCountry.code,
//     };

//     console.log('Member Registration:', registrationData);

//     Alert.alert(
//       'Registration Successful',
//       'Your registration details have been submitted successfully.',
//       [
//         {
//           text: 'OK',
//           onPress: () => navigation.goBack(),
//         },
//       ],
//     );
//   };

//   // ------------------------------------------
//   // REUSABLE TEXT FIELD
//   // ------------------------------------------

//   const renderField = ({
//     name,
//     label,
//     placeholder,
//     required = false,
//     keyboardType = 'default',
//     rules = {},
//     maxLength,
//   }) => (
//     <View style={styles.fieldContainer}>
//       <Text style={styles.label}>
//         {label}
//         {required && (
//           <Text style={styles.required}> *</Text>
//         )}
//       </Text>

//       <Controller
//         control={control}
//         name={name}
//         rules={rules}
//         render={({field: {onChange, onBlur, value}}) => (
//           <TextInput
//             style={[
//               styles.input,
//               errors[name] && styles.inputError,
//             ]}
//             value={value}
//             onChangeText={onChange}
//             onBlur={onBlur}
//             placeholder={placeholder}
//             placeholderTextColor="#999999"
//             keyboardType={keyboardType}
//             maxLength={maxLength}
//             autoCapitalize={
//               name === 'email' ? 'none' : 'sentences'
//             }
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

//   // ------------------------------------------
//   // REUSABLE SELECTION MODAL
//   // ------------------------------------------

//   const renderSelectionModal = ({
//     visible,
//     onClose,
//     title,
//     data,
//     onSelect,
//     isSelected,
//     getLabel,
//     keyExtractor,
//   }) => (
//     <Modal
//       visible={visible}
//       transparent
//       animationType="slide"
//       onRequestClose={onClose}>

//       <Pressable
//         style={styles.modalOverlay}
//         onPress={onClose}>

//         <Pressable
//           style={styles.modalContent}
//           onPress={event => event.stopPropagation()}>

//           <View style={styles.modalHeader}>
//             <Text style={styles.modalTitle}>
//               {title}
//             </Text>

//             <Pressable
//               onPress={onClose}
//               hitSlop={10}>
//               <X size={22} color="#61230F" />
//             </Pressable>
//           </View>

//           <FlatList
//             data={data}
//             keyExtractor={keyExtractor}
//             keyboardShouldPersistTaps="handled"
//             renderItem={({item}) => {
//               const selected = isSelected(item);

//               return (
//                 <Pressable
//                   style={styles.modalOption}
//                   onPress={() => {
//                     onSelect(item);
//                     onClose();
//                   }}>

//                   <Text style={styles.modalOptionText}>
//                     {getLabel(item)}
//                   </Text>

//                   {selected && (
//                     <Check
//                       size={19}
//                       color="#600D19"
//                     />
//                   )}
//                 </Pressable>
//               );
//             }}
//           />
//         </Pressable>
//       </Pressable>
//     </Modal>
//   );

//   // ------------------------------------------
//   // MAIN UI
//   // ------------------------------------------

//   return (
//     <View style={styles.container}>

//       {/* HEADER */}

//       <ScreenHeader
//         title="Become a community member"
//         navigation={navigation}
//       />

//       <KeyboardAvoidingView
//         style={styles.flex}
//         behavior={
//           Platform.OS === 'ios' ? 'padding' : undefined
//         }>

//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           keyboardShouldPersistTaps="handled"
//           contentContainerStyle={styles.scrollContent}>

//           {/* FULL NAME */}

//           {renderField({
//             name: 'fullName',
//             label: 'Full Name',
//             placeholder: 'Enter your full name',
//             required: true,
//             rules: {
//               required: 'Full name is required',
//               minLength: {
//                 value: 2,
//                 message: 'Enter at least 2 characters',
//               },
//             },
//           })}

//           {/* MOBILE NUMBER */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               Mobile Number
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <View
//               style={[
//                 styles.mobileContainer,
//                 errors.mobile && styles.inputError,
//               ]}>

//               <Pressable
//                 style={styles.countrySelector}
//                 onPress={() => setCountryModalVisible(true)}>

//                 <Text style={styles.flag}>
//                   {selectedCountry.flag}
//                 </Text>

//                 <Text style={styles.countryCode}>
//                   {selectedCountry.code}
//                 </Text>

//                 <ChevronDown
//                   size={15}
//                   color="#777777"
//                 />
//               </Pressable>

//               <Controller
//                 control={control}
//                 name="mobile"
//                 rules={{
//                   required: 'Mobile number is required',
//                   pattern: {
//                     value: /^[0-9]{10}$/,
//                     message: 'Enter a valid 10-digit mobile number',
//                   },
//                 }}
//                 render={({field: {onChange, onBlur, value}}) => (
//                   <TextInput
//                     style={styles.mobileInput}
//                     value={value}
//                     onChangeText={text =>
//                       onChange(text.replace(/[^0-9]/g, ''))
//                     }
//                     onBlur={onBlur}
//                     placeholder="Enter mobile number"
//                     placeholderTextColor="#999999"
//                     keyboardType="phone-pad"
//                     maxLength={10}
//                   />
//                 )}
//               />
//             </View>

//             {errors.mobile && (
//               <Text style={styles.errorText}>
//                 {errors.mobile.message}
//               </Text>
//             )}
//           </View>

//           {/* EMAIL */}

//           {renderField({
//             name: 'email',
//             label: 'Email Address',
//             placeholder: 'Enter your email address',
//             keyboardType: 'email-address',
//             rules: {
//               pattern: {
//                 value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                 message: 'Enter a valid email address',
//               },
//             },
//           })}

//           {/* DATE OF BIRTH */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               Date of Birth
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <View style={styles.dateContainer}>
//               <CalendarDays
//                 size={moderateScale(19)}
//                 color="#777777"
//               />

//               <Controller
//                 control={control}
//                 name="dob"
//                 rules={{
//                   required: 'Date of birth is required',
//                   validate: value => {
//                     const match = value.match(
//                       /^([0-3]\d)\/([0-1]\d)\/(\d{4})$/,
//                     );

//                     if (!match) {
//                       return 'Use DD/MM/YYYY format';
//                     }

//                     const [, day, month, year] = match;

//                     const date = new Date(
//                       Number(year),
//                       Number(month) - 1,
//                       Number(day),
//                     );

//                     if (
//                       date.getDate() !== Number(day) ||
//                       date.getMonth() !== Number(month) - 1 ||
//                       date.getFullYear() !== Number(year)
//                     ) {
//                       return 'Enter a valid date';
//                     }

//                     if (date > new Date()) {
//                       return 'Date cannot be in the future';
//                     }

//                     return true;
//                   },
//                 }}
//                 render={({field: {onChange, onBlur, value}}) => (
//                   <TextInput
//                     style={styles.dateInput}
//                     value={value}
//                     onChangeText={onChange}
//                     onBlur={onBlur}
//                     placeholder="DD/MM/YYYY"
//                     placeholderTextColor="#999999"
//                     keyboardType="numbers-and-punctuation"
//                     maxLength={10}
//                   />
//                 )}
//               />
//             </View>

//             {errors.dob && (
//               <Text style={styles.errorText}>
//                 {errors.dob.message}
//               </Text>
//             )}
//           </View>

//           {/* GENDER */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               Gender
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <Controller
//               control={control}
//               name="gender"
//               rules={{
//                 required: 'Please select gender',
//               }}
//               render={({field: {value, onChange}}) => (
//                 <View style={styles.genderContainer}>

//                   {['Male', 'Female'].map(item => {
//                     const selected = value === item;

//                     return (
//                       <Pressable
//                         key={item}
//                         style={styles.genderOption}
//                         onPress={() => {
//                           onChange(item);
//                         }}
//                         accessibilityRole="radio"
//                         accessibilityState={{
//                           selected,
//                         }}>

//                         <View
//                           style={[
//                             styles.radioOuter,
//                             selected &&
//                               styles.radioOuterSelected,
//                           ]}>

//                           {selected && (
//                             <View style={styles.radioInner} />
//                           )}
//                         </View>

//                         <Text style={styles.genderText}>
//                           {item}
//                         </Text>
//                       </Pressable>
//                     );
//                   })}

//                 </View>
//               )}
//             />

//             {errors.gender && (
//               <Text style={styles.errorText}>
//                 {errors.gender.message}
//               </Text>
//             )}
//           </View>

//           {/* GOTRA */}

//           {renderField({
//             name: 'gotra',
//             label: 'Gotra',
//             placeholder: 'Enter your Gotra',
//             required: true,
//             rules: {
//               required: 'Gotra is required',
//             },
//           })}

//           {/* NATIVE PLACE */}

//           {renderField({
//             name: 'nativePlace',
//             label: 'Native Place',
//             placeholder: 'Enter your native place',
//           })}

//           {/* STATE */}

//           <View style={styles.fieldContainer}>
//             <Text style={styles.label}>
//               State
//               <Text style={styles.required}> *</Text>
//             </Text>

//             <Pressable
//               style={[
//                 styles.dropdown,
//                 errors.state && styles.inputError,
//               ]}
//               onPress={() => setStateModalVisible(true)}>

//               <Text
//                 style={[
//                   styles.dropdownText,
//                   !selectedState && styles.placeholderText,
//                 ]}>
//                 {selectedState || 'Select State'}
//               </Text>

//               <ChevronDown
//                 size={moderateScale(19)}
//                 color="#777777"
//               />
//             </Pressable>

//             {errors.state && (
//               <Text style={styles.errorText}>
//                 {errors.state.message}
//               </Text>
//             )}
//           </View>

//           {/* CITY */}

//           {renderField({
//             name: 'city',
//             label: 'City',
//             placeholder: 'Enter your city',
//             required: true,
//             rules: {
//               required: 'City is required',
//             },
//           })}

//           {/* TERMS AND CONDITIONS */}

//           <View style={styles.termsContainer}>
//             <Pressable
//               style={[
//                 styles.checkbox,
//                 acceptedTerms && styles.checkboxChecked,
//               ]}
//               onPress={() =>
//                 setAcceptedTerms(previous => !previous)
//               }
//               accessibilityRole="checkbox"
//               accessibilityState={{
//                 checked: acceptedTerms,
//               }}>

//               {acceptedTerms && (
//                 <Check
//                   size={moderateScale(15)}
//                   color="#FFFFFF"
//                   strokeWidth={3}
//                 />
//               )}
//             </Pressable>

//             <Text style={styles.termsText}>
//               I agree to the{' '}

//               <Text
//                 style={styles.termsLink}
//                 onPress={() =>
//                   Alert.alert(
//                     'Terms & Conditions',
//                     'Connect your Terms & Conditions screen here.',
//                   )
//                 }>
//                 Terms & Conditions
//               </Text>

//               {' '}and{' '}

//               <Text
//                 style={styles.termsLink}
//                 onPress={() =>
//                   Alert.alert(
//                     'Privacy Policy',
//                     'Connect your Privacy Policy screen here.',
//                   )
//                 }>
//                 Privacy Policy
//               </Text>
//               .
//             </Text>
//           </View>

//           {/* SUBMIT BUTTON */}

//           <Pressable
//             style={({pressed}) => [
//               styles.submitButton,
//               pressed && styles.submitPressed,
//             ]}
//             onPress={handleSubmit(onSubmit)}>

//             <Text style={styles.submitText}>
//               Submit
//             </Text>
//           </Pressable>

//         </ScrollView>
//       </KeyboardAvoidingView>

//       {/* COUNTRY SELECTION MODAL */}

//       {renderSelectionModal({
//         visible: countryModalVisible,
//         onClose: () => setCountryModalVisible(false),
//         title: 'Select Country',
//         data: COUNTRY_CODES,
//         onSelect: setSelectedCountry,
//         isSelected: item =>
//           selectedCountry.label === item.label &&
//           selectedCountry.code === item.code,
//         getLabel: item =>
//           `${item.flag}  ${item.label} (${item.code})`,
//         keyExtractor: item =>
//           `${item.label}-${item.code}`,
//       })}

//       {/* STATE SELECTION MODAL */}

//       {renderSelectionModal({
//         visible: stateModalVisible,
//         onClose: () => setStateModalVisible(false),
//         title: 'Select State',
//         data: STATES,
//         onSelect: item =>
//           setValue('state', item, {
//             shouldValidate: true,
//             shouldDirty: true,
//           }),
//         isSelected: item => selectedState === item,
//         getLabel: item => item,
//         keyExtractor: item => item,
//       })}

//     </View>
//   );
// };

// export default MemberRegistrationScreen;

// // ------------------------------------------
// // STYLES
// // ------------------------------------------

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   flex: {
//     flex: 1,
//   },

//   scrollContent: {
//     paddingHorizontal: moderateScale(16),
//     paddingTop: moderateScale(12),
//     paddingBottom: moderateScale(30),
//   },

//   fieldContainer: {
//     marginBottom: moderateScale(15),
//   },

//   label: {
//     fontSize: fontSize(13),
//     fontWeight: '500',
//     color: theme.colors.text,
//     marginBottom: moderateScale(6),
//   },

//   required: {
//     color: '#B3261E',
//   },

//   input: {
//     height: moderateScale(45),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     backgroundColor: '#FFFFFF',
//     paddingHorizontal: moderateScale(12),
//     fontSize: fontSize(14),
//     color: '#333333',
//     borderRadius: 0,
//   },

//   inputError: {
//     borderColor: '#C62828',
//   },

//   errorText: {
//     color: '#C62828',
//     fontSize: fontSize(11),
//     marginTop: moderateScale(4),
//   },

//   // MOBILE

//   mobileContainer: {
//     height: moderateScale(45),
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//   },

//   countrySelector: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(9),
//     height: '100%',
//     borderRightWidth: 1,
//     borderRightColor: theme.colors.border,
//     gap: moderateScale(5),
//   },

//   flag: {
//     fontSize: fontSize(16),
//   },

//   countryCode: {
//     color: '#444444',
//     fontSize: fontSize(13),
//   },

//   mobileInput: {
//     flex: 1,
//     height: '100%',
//     paddingHorizontal: moderateScale(10),
//     color: '#333333',
//     fontSize: fontSize(14),
//   },

//   // DATE OF BIRTH

//   dateContainer: {
//     height: moderateScale(45),
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     backgroundColor: '#FFFFFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(12),
//     gap: moderateScale(10),
//   },

//   dateInput: {
//     flex: 1,
//     height: '100%',
//     color: '#333333',
//     fontSize: fontSize(14),
//   },

//   // GENDER

//   genderContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(25),
//     paddingVertical: moderateScale(3),
//   },

//   genderOption: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(7),
//     paddingVertical: moderateScale(3),
//   },

//   radioOuter: {
//     width: moderateScale(22),
//     height: moderateScale(22),
//     borderRadius: moderateScale(11),
//     borderWidth: 1.5,
//     borderColor: '#BDBDBD',
//     backgroundColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   radioOuterSelected: {
//     backgroundColor: '#700F18',
//     borderColor: '#700F18',
//   },

//   radioInner: {
//     width: moderateScale(8),
//     height: moderateScale(8),
//     borderRadius: moderateScale(4),
//     backgroundColor: '#FFFFFF',
//   },

//   genderText: {
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },

//   // STATE DROPDOWN

//   dropdown: {
//     height: moderateScale(45),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: moderateScale(12),
//   },

//   dropdownText: {
//     fontSize: fontSize(14),
//     color: '#333333',
//   },

//   placeholderText: {
//     color: '#999999',
//   },

//   // TERMS

//   termsContainer: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     marginTop: moderateScale(2),
//     marginBottom: moderateScale(23),
//     gap: moderateScale(9),
//   },

//   checkbox: {
//     width: moderateScale(19),
//     height: moderateScale(19),
//     borderWidth: 1.5,
//     borderColor: '#600D19',
//     borderRadius: moderateScale(3),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   checkboxChecked: {
//     backgroundColor: '#600D19',
//   },

//   termsText: {
//     flex: 1,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(19),
//     color: '#555555',
//   },

//   termsLink: {
//     color: '#61230F',
//     textDecorationLine: 'underline',
//     fontWeight: '600',
//   },

//   // SUBMIT

//   submitButton: {
//     height: moderateScale(46),
//     backgroundColor: '#700F18',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: moderateScale(5),
//   },

//   submitPressed: {
//     opacity: 0.8,
//   },

//   submitText: {
//     color: '#FFFFFF',
//     fontSize: fontSize(15),
//     fontWeight: '600',
//   },

//   // MODALS

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.45)',
//     justifyContent: 'flex-end',
//   },

//   modalContent: {
//     backgroundColor: theme.colors.background,
//     borderTopLeftRadius: moderateScale(18),
//     borderTopRightRadius: moderateScale(18),
//     maxHeight: '70%',
//     paddingBottom: moderateScale(20),
//   },

//   modalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: moderateScale(18),
//     borderBottomWidth: 1,
//     borderBottomColor: theme.colors.border,
//   },

//   modalTitle: {
//     fontSize: fontSize(17),
//     fontWeight: '700',
//     color: '#61230F',
//   },

//   modalOption: {
//     minHeight: moderateScale(48),
//     paddingHorizontal: moderateScale(18),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderBottomWidth: 1,
//     borderBottomColor: theme.colors.border,
//   },

//   modalOptionText: {
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//   },
// }));
