
import React from 'react';

import {
  View,
  Text,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  fontSize,
  spacing,
} from '../../hooks/responsive';

const HomeSectionHeader = ({
  title,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>
        {title}
      </Text>
    </View>
  );
};

// Styles
const styles = StyleSheet.create(theme => ({

  container: {
    width: '100%',
    marginBottom: spacing(1.2),
  },

  title: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(20),
    color: theme.colors.text,
  },

}));

export default HomeSectionHeader;










// import React from 'react';

// import {
//   View,
//   Text,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const HomeSectionHeader = ({
//   title,
//   style,
// }) => {
//   return (
//     <View style={[styles.container, style]}>
//       <Text style={styles.title}>
//         {title}
//       </Text>
//     </View>
//   );
// };

// // Styles
// const styles = StyleSheet.create(theme => ({

//   container: {
//     width: '100%',
//     marginBottom: spacing(1.2),
//   },

//   title: {
//     fontSize: fontSize(16),
//     fontWeight: '700',
//     color: theme.colors.text,
//   },

// }));

// export default HomeSectionHeader;
