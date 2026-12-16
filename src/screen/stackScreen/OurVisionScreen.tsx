
import React from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  UsersRound,
  BookOpen,
  Landmark,
} from 'lucide-react-native';

import ScreenHeader from '../../components/common/ScreenHeader';
import VisionInfoCard from '../../components/cards/VisionInfoCard';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

const visionData = [
  {
    id: '1',
    title: 'Community Unity',
    description:
      'To strengthen bonds and foster togetherness among all members.',
    Icon: UsersRound,
  },
  {
    id: '2',
    title: 'Education & Knowledge',
    description:
      'To promote education, skill development and guidance for future generations.',
    Icon: BookOpen,
  },
  {
    id: '3',
    title: 'Cultural Preservation',
    description:
      'To conserve and celebrate our Vedic traditions, values and heritage.',
    Icon: Landmark,
  },
];

const OurVisionScreen = ({navigation}) => {
  return (
    <View style={styles.container}>

      {/* Reusable Header */}
      <ScreenHeader
        title="Our Vision"
        navigation={navigation}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* Lotus Logo */}
        <Image
          source={require('../../assets/images/vision-lotus-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Vision Heading */}
        <Text style={styles.heading}>
          Our Vision for a Stronger
          {'\n'}
          Community
        </Text>

        {/* Vision Description */}
        <Text style={styles.description}>
          A well-connected, educated and socially
          empowered Brahmin community that preserves
          its rich heritage and contributes to society.
        </Text>

        {/* Reusable Vision Cards */}
        <View style={styles.cardsContainer}>
          {visionData.map(item => (
            <VisionInfoCard
              key={item.id}
              title={item.title}
              description={item.description}
              Icon={item.Icon}
              onPress={() => {
                // Add navigation or action here if needed.
              }}
            />
          ))}
        </View>

      </ScrollView>
    </View>
  );
};

export default OurVisionScreen;

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  content: {
    paddingHorizontal: spacing(2),
    paddingTop: spacing(3),
    paddingBottom: spacing(4),
  },

  logo: {
    width: moderateScale(70),
    height: moderateScale(36),
    alignSelf: 'center',
    marginBottom: spacing(1.5),
  },

  heading: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
    fontSize: fontSize(20),
    textAlign: 'center',
    lineHeight: moderateScale(25),
    marginBottom: spacing(1.5),
  },

  description: {
    fontFamily: theme.typography.fontFamily.regular,
    color: theme.colors.text,
    fontSize: fontSize(12),
    lineHeight: moderateScale(19),
    textAlign: 'center',
    paddingHorizontal: spacing(1.5),
    opacity: 0.85,
    marginBottom: spacing(2.5),
  },

  cardsContainer: {
    marginTop: spacing(0.5),
  },
}));













// import React from 'react';

// import {
//   View,
//   Text,
//   Image,
//   ScrollView,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   UsersRound,
//   BookOpen,
//   Landmark,
// } from 'lucide-react-native';

// import ScreenHeader from '../../components/common/ScreenHeader';
// import VisionInfoCard from '../../components/cards/VisionInfoCard';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const visionData = [
//   {
//     id: '1',
//     title: 'Community Unity',
//     description:
//       'To strengthen bonds and foster togetherness among all members.',
//     Icon: UsersRound,
//   },
//   {
//     id: '2',
//     title: 'Education & Knowledge',
//     description:
//       'To promote education, skill development and guidance for future generations.',
//     Icon: BookOpen,
//   },
//   {
//     id: '3',
//     title: 'Cultural Preservation',
//     description:
//       'To conserve and celebrate our Vedic traditions, values and heritage.',
//     Icon: Landmark,
//   },
// ];

// const OurVisionScreen = ({navigation}) => {
//   return (
//     <View style={styles.container}>

//       {/* Reusable Header */}
//       <ScreenHeader
//         title="Our Vision"
//         navigation={navigation}
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.content}
//       >

//         {/* Lotus Logo */}
//         <Image
//           source={require('../../assets/images/vision-lotus-logo.png')}
//           style={styles.logo}
//           resizeMode="contain"
//         />

//         {/* Vision Heading */}
//         <Text style={styles.heading}>
//           Our Vision for a Stronger
//           {'\n'}
//           Community
//         </Text>

//         {/* Vision Description */}
//         <Text style={styles.description}>
//           A well-connected, educated and socially
//           empowered Brahmin community that preserves
//           its rich heritage and contributes to society.
//         </Text>

//         {/* Reusable Vision Cards */}
//         <View style={styles.cardsContainer}>
//           {visionData.map(item => (
//             <VisionInfoCard
//               key={item.id}
//               title={item.title}
//               description={item.description}
//               Icon={item.Icon}
//               onPress={() => {
//                 // Add navigation or action here if needed.
//               }}
//             />
//           ))}
//         </View>

//       </ScrollView>
//     </View>
//   );
// };

// export default OurVisionScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   content: {
//     paddingHorizontal: spacing(2),
//     paddingTop: spacing(3),
//     paddingBottom: spacing(4),
//   },

//   logo: {
//     width: moderateScale(70),
//     height: moderateScale(36),
//     alignSelf: 'center',
//     marginBottom: spacing(1.5),
//   },

//   heading: {
//     color: theme.colors.primary,
//     fontSize: fontSize(20),
//     fontWeight: '800',
//     textAlign: 'center',
//     lineHeight: moderateScale(25),
//     marginBottom: spacing(1.5),
//   },

//   description: {
//     color: theme.colors.text,
//     fontSize: fontSize(12),
//     lineHeight: moderateScale(19),
//     textAlign: 'center',
//     paddingHorizontal: spacing(1.5),
//     opacity: 0.85,
//     marginBottom: spacing(2.5),
//   },

//   cardsContainer: {
//     marginTop: spacing(0.5),
//   },
// }));
