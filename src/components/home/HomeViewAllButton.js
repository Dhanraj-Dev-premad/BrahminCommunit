import React from 'react';
import {
  View,
  Text,
  Pressable,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
} from '../../hooks/responsive';

const HomeViewAllButton = ({
  title = 'View All',
  onPress,
}) => {
  return (
    <View style={styles.container}>
      <Pressable
        style={({pressed}) => [
          styles.button,
          pressed && styles.pressed,
        ]}
        onPress={onPress}>

        <Text style={styles.buttonText}>
          {title}
        </Text>

      </Pressable>
    </View>
  );
};

export default HomeViewAllButton;

const styles = StyleSheet.create(theme => ({
  container: {
    alignItems: 'center',
    marginTop: moderateScale(5),
  },

  button: {
    minWidth: moderateScale(105),
    height: moderateScale(36),
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
  },

  pressed: {
    opacity: 0.8,
  },

  buttonText: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(12),
    color: theme.colors.secondary,
  },
}));