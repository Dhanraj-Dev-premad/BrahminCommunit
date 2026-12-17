
import React from 'react';
import {View, Text} from 'react-native';

import useAppTextStyles from '../hooks/useAppTextStyles';
import useAppFonts from '../hooks/useAppFonts';
import { useLanguage } from '../context/LanguageContext'; 

const FontTest = () => {
  const styles = useAppTextStyles();
  const fontFamily = useAppFonts();
  const {language} = useLanguage();

  return (
    <View style={{padding: 20, gap: 15}}>
      <Text style={styles.h1}>
        Font Testing
      </Text>

      <Text style={styles.body}>
        English: Welcome to our community.
      </Text>

      <Text style={styles.body}>
        Hindi: हमारे समुदाय में आपका स्वागत है।
      </Text>

      <Text>
        Current Language: {language}
      </Text>

      <Text>
        Regular Font: {fontFamily.regular}
      </Text>

      <Text>
        Bold Font: {fontFamily.bold}
      </Text>
    </View>
  );
};

export default FontTest;
