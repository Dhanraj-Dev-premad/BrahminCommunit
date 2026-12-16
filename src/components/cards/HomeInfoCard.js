
import React from 'react';

import {
  View,
  Text,
  Pressable,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  fontSize,
  spacing,
  moderateScale,
} from '../../hooks/responsive';

const HomeInfoCard = ({
  date,
  title,
  description,
  important = false,
  onPress,
}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      android_ripple={{color: '#F4DEC0'}}
      style={({pressed}) => [
        styles.card,
        important && styles.importantCard,
        pressed && styles.pressed,
      ]}>

      {/* Card Header */}
      <View style={styles.header}>

        <Text style={styles.date}>
          {date}
        </Text>

        {important && (
          <View style={styles.importantBadge}>
            <Text style={styles.importantText}>
              Important
            </Text>
          </View>
        )}

      </View>

      {/* Title */}
      <Text style={styles.title}>
        {title}
      </Text>

      {/* Description */}
      <Text style={styles.description}>
        {description}
      </Text>

    </Pressable>
  );
};

const styles = StyleSheet.create(theme => ({

  card: {
    width: '100%',
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: moderateScale(3),
    padding: spacing(1.5),
    marginBottom: spacing(1.5),
    overflow: 'hidden',
  },

  importantCard: {
    backgroundColor: '#FFF9EB',
  },

  pressed: {
    opacity: 0.8,
  },

  // Card Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing(0.8),
    marginBottom: spacing(0.8),
  },

  date: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(11),
  },

  // Important Badge
  importantBadge: {
    backgroundColor: '#FFF0D2',
    paddingHorizontal: spacing(1),
    paddingVertical: spacing(0.4),
    borderRadius: moderateScale(12),
  },

  importantText: {
    color: theme.colors.primary,
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(10),
  },

  // Title
  title: {
    color: theme.colors.text,
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(15),
    marginBottom: spacing(0.6),
  },

  // Description
  description: {
    color: theme.colors.text,
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(12),
    lineHeight: fontSize(18),
    opacity: 0.75,
  },

}));

export default HomeInfoCard;
