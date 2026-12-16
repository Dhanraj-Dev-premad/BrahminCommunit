
import React, {useState} from 'react';

import {
  View,
  FlatList,
  StatusBar,
  Modal,
  Image,
  Pressable,
} from 'react-native';

import {X} from 'lucide-react-native';

import {StyleSheet} from 'react-native-unistyles';
import personImage from "../../assets/images/person.png"
import homeGallery from "../../assets/images/homeGallery.png"

import {
  spacing,
  moderateScale,
} from '../../hooks/responsive';

// ========================================
// COMMON COMPONENTS
// ========================================

import AppHeader from '../../components/common/AppHeader';

// ========================================
// HOME COMPONENTS
// ========================================

import HomeSectionHeader from '../../components/home/HomeSectionHeader';
import HomeHeroBanner from '../../components/home/HomeHeroBanner';
import HomeMemberBanner from '../../components/home/HomeMemberBanner';
import HomeArticlesSection from '../../components/home/HomeArticlesSection';
import HomeViewAllButton from '../../components/home/HomeViewAllButton';

// ========================================
// CARD COMPONENTS
// ========================================

import HomeInfoCard from '../../components/cards/HomeInfoCard';
import HomeAssociateCard from '../../components/cards/HomeAssociateCard';
import HomeGalleryCard from '../../components/cards/HomeGalleryCard';

// ========================================
// MODALS
// ========================================

import AssociateProfileModal from '../../components/modals/AssociateProfileModal';

// ========================================
// HERO BANNER DATA
// ========================================

const homeBannerImage = require('../../assets/images/home-banner.png');

const homeBanners = [
  {
    id: '1',
    imageSource: homeBannerImage,
    label: 'BRAHMIN COMMUNITY',
    title: 'Preserving Our Heritage, Strengthening Our Community',
    description:
      'A unified platform to connect, collaborate and grow together.',
    buttonTitle: 'Become a Member',
  },
  {
    id: '2',
    imageSource: homeBannerImage,
    label: 'OUR HERITAGE',
    title: 'Preserving Our Heritage, Strengthening Our Community',
    description:
      'A unified platform to connect, collaborate and grow together.',
    buttonTitle: 'Become a Member',
  },
  {
    id: '3',
    imageSource: homeBannerImage,
    label: 'STAY CONNECTED',
    title: 'Preserving Our Heritage, Strengthening Our Community',
    description:
      'A unified platform to connect, collaborate and grow together.',
    buttonTitle: 'Become a Member',
  },
];

// ========================================
// ANNOUNCEMENTS DATA
// ========================================

const announcements = [
  {
    id: '1',
    title: 'Community General Meeting',
    date: '15 Dec 2026',
    city: 'Jaipur',
    description:
      'All community members are invited to attend the upcoming general meeting.',
    important: true,
  },
  {
    id: '2',
    title: 'Membership Registration',
    date: '10 Dec 2026',
    city: 'Delhi',
    description:
      'Registration is open for new members. Connect with our community.',
    important: false,
  },
];

// ========================================
// UPCOMING EVENTS DATA
// ========================================

const events = [
  {
    id: '1',
    title: 'Brahmin Samaj Samuhik Sammelan',
    date: '28 Dec 2026',
    time: '10:00 AM',
    location: 'Jaipur',
    description:
      'A grand community gathering to discuss social, educational and cultural initiatives.',
    status: 'Upcoming',
    category: 'upcoming',
    image: {
      uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
    },
  },
  {
    id: '2',
    title: 'Varshik Havan & Sanskritik Karyakram',
    date: '15 Jan 2027',
    time: '09:00 AM',
    location: 'Udaipur',
    description:
      'Annual havan and cultural program for the unity and well-being of our community.',
    status: 'Upcoming',
    category: 'upcoming',
    image: {
      uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=900',
    },
  },
];

// ========================================
// COMMUNITY ASSOCIATES DATA
// ========================================

const associates = [
  {
    id: '1',
    name: 'Dr. Rajesh Sharma',
    designation: 'President',
    phone: '+91 98765 43210',
    email: 'rajesh@example.com',
    location: 'Jaipur, Rajasthan',
    imageSource: personImage,
    about:
      'A dedicated community member and successful businessman, actively contributing to social and cultural initiatives of the community.',
  },
  {
    id: '2',
    name: 'Aditya Sharma',
    designation: 'Secretary',
    phone: '+91 98765 43211',
    email: 'aditya@example.com',
    location: 'Jaipur, Rajasthan',
    imageSource: homeGallery,
    about:
      'Actively working towards community development and social initiatives.',
  },
  {
    id: '3',
    name: 'Prof. Mahesh Trivedi',
    designation: 'Treasurer',
    phone: '+91 98765 43212',
    email: 'mahesh@example.com',
    location: 'Ajmer, Rajasthan',
    imageSource: homeGallery,
    about:
      'Dedicated to educational and cultural development.',
  },
  {
    id: '4',
    name: 'Amit Vyas',
    designation: 'Member',
    phone: '+91 98765 43213',
    email: 'amit@example.com',
    location: 'Jodhpur, Rajasthan',
    imageSource: personImage,
    about:
      'Contributing to community management and social activities.',
  },
];

// ========================================
// GALLERY DATA
// ========================================

const galleryImages = [
  {
    id: '1',
    imageSource: personImage
  },
  {
    id: '2',
   imageSource: homeGallery
  },
  {
    id: '3',
    imageSource: homeGallery
  },
  {
    id: '4',
    imageSource: personImage
  },
];

// ========================================
// ARTICLES DATA
// Compatible with ArticleDetailsScreen
// ========================================

const articles = [
  {
    id: '1',
    category: 'Community Update',
    date: '26 Nov 2026',
    title: 'Annual Brahmin Samaj Meet Announced',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000',
    description:
      'The annual community meet will be held on 26 Nov 2026 in Jaipur. All members are invited to participate.',
    content: [
      'The annual Brahmin Samaj community meet is being organized in Jaipur to bring community members together.',
      'The event will provide an opportunity to discuss community development, cultural activities and upcoming initiatives.',
      'All community members are invited to participate and contribute to making this gathering successful.',
    ],
  },
  {
    id: '2',
    category: 'Community Update',
    date: '26 Nov 2026',
    title: 'Annual Brahmin Samaj Meet Announced',
    image:
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1000',
    description:
      'The annual community meet will be held on 26 Nov 2026 in Jaipur. All members are invited to participate.',
    content: [
      'The annual Brahmin Samaj community meet is being organized in Jaipur to bring community members together.',
      'The event will provide an opportunity to discuss community development, cultural activities and upcoming initiatives.',
      'All community members are invited to participate and contribute to making this gathering successful.',
    ],
  },
];

// ========================================
// HOME SCREEN
// ========================================

const HomeScreen = ({navigation}) => {
  // ======================================
  // ASSOCIATE MODAL STATES
  // ======================================

  const [profileVisible, setProfileVisible] = useState(false);
  const [selectedAssociate, setSelectedAssociate] = useState(null);

  // ======================================
  // GALLERY MODAL STATES
  // ======================================

  const [galleryVisible, setGalleryVisible] = useState(false);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);

  // ======================================
  // COMMON NAVIGATION
  // ======================================

  const handleNavigation = (screenName, params) => {
    navigation.navigate(screenName, params);
  };

  // ======================================
  // ANNOUNCEMENT NAVIGATION
  // ======================================

  const handleAnnouncementPress = item => {
    navigation.navigate('AnnouncementDetails', {
      announcement: item,
    });
  };

  // ======================================
  // EVENT NAVIGATION
  // ======================================

  const handleEventPress = item => {
    navigation.navigate('EventDetails', {
      event: item,
    });
  };

  // ======================================
  // ASSOCIATE PROFILE MODAL
  // ======================================

  const handleViewAssociate = item => {
    setSelectedAssociate(item);
    setProfileVisible(true);
  };

  const handleCloseAssociate = () => {
    setProfileVisible(false);
  };

  // ======================================
  // ARTICLE NAVIGATION
  // ======================================

  const handleArticlePress = item => {
    navigation.navigate('ArticleDetails', {
      article: item,
    });
  };

  // ======================================
  // GALLERY IMAGE PREVIEW
  // ======================================

  const handleGalleryImagePress = item => {
    setSelectedGalleryImage(item.imageSource);
    setGalleryVisible(true);
  };

  const handleCloseGallery = () => {
    setGalleryVisible(false);
    setSelectedGalleryImage(null);
  };

  // ======================================
  // HOME CONTENT
  // ======================================

  const renderContent = () => (
    <View style={styles.content}>
      {/* HERO BANNER */}

      <HomeHeroBanner
        data={homeBanners.map(item => ({
          ...item,
          onPress: () => handleNavigation('ContactUs'),
        }))}
      />

      {/* LATEST ANNOUNCEMENTS */}

      <View style={styles.section}>
        <HomeSectionHeader title="Latest Announcements" />

        {announcements.map(item => (
          <HomeInfoCard
            key={item.id}
            date={item.date}
            title={item.title}
            description={item.description}
            important={item.important}
            onPress={() => handleAnnouncementPress(item)}
          />
        ))}

        <HomeViewAllButton
          onPress={() => handleNavigation('Announcements')}
        />
      </View>

      {/* UPCOMING EVENTS */}

      <View style={styles.section}>
        <HomeSectionHeader title="Upcoming Events" />

        {events.map(item => (
          <HomeInfoCard
            key={item.id}
            date={item.date}
            title={item.title}
            description={item.description}
            onPress={() => handleEventPress(item)}
          />
        ))}

        <HomeViewAllButton
          onPress={() => handleNavigation('Events')}
        />
      </View>

      {/* COMMUNITY ASSOCIATES */}

      <View style={styles.section}>
        <HomeSectionHeader title="Community Associates" />

        <View style={styles.twoColumnGrid}>
          {associates.map(item => (
            <View key={item.id} style={styles.gridItem}>
              <HomeAssociateCard
                name={item.name}
                designation={item.designation}
                imageSource={item.imageSource}
                onPress={() => handleViewAssociate(item)}
              />
            </View>
          ))}
        </View>

        <HomeViewAllButton
          onPress={() => handleNavigation('Associates')}
        />
      </View>

      {/* GALLERY */}

      <View style={styles.section}>
        <HomeSectionHeader title="Gallery" />

        <View style={styles.twoColumnGrid}>
          {galleryImages.map(item => (
            <View key={item.id} style={styles.gridItem}>
              <HomeGalleryCard
                imageSource={item.imageSource}
                onPress={() => handleGalleryImagePress(item)}
              />
            </View>
          ))}
        </View>

        <HomeViewAllButton
          onPress={() => handleNavigation('Gallery')}
        />
      </View>

      {/* LATEST ARTICLES */}

      <View style={styles.section}>
        <HomeArticlesSection
          articles={articles}
          onArticlePress={handleArticlePress}
        />

        <HomeViewAllButton
          onPress={() => handleNavigation('Articles')}
        />
      </View>

      {/* BECOME A MEMBER */}

      <HomeMemberBanner
        onPress={() =>
          handleNavigation('MemberRegistrationScreen')
        }
      />
    </View>
  );

  // ======================================
  // MAIN RETURN
  // ======================================

  return (
    <View style={styles.container}>
      {/* STATUS BAR */}

      <StatusBar
        backgroundColor={styles.statusBar.backgroundColor}
        barStyle="light-content"
      />

      {/* APP HEADER */}

      <AppHeader
        title="Home"
        navigation={navigation}
      />

      {/* HOME CONTENT */}

      <FlatList
        data={[]}
        renderItem={null}
        ListHeaderComponent={renderContent}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        keyExtractor={item => item.id}
      />

      {/* ASSOCIATE PROFILE MODAL */}

      <AssociateProfileModal
        visible={profileVisible}
        associate={selectedAssociate}
        onClose={handleCloseAssociate}
        onSendMessage={associate => {
          console.log('Send message:', associate.name);
        }}
        onContact={associate => {
          console.log('Contact member:', associate.phone);
        }}
      />

      {/* GALLERY FULL SCREEN MODAL */}

      <Modal
        visible={galleryVisible}
        transparent={true}
        animationType="fade"
        statusBarTranslucent={true}
        onRequestClose={handleCloseGallery}
      >
        <View style={styles.galleryModalContainer}>
          {/* SELECTED IMAGE */}

          {selectedGalleryImage && (
            <Image
              source={selectedGalleryImage}
              style={styles.galleryPreviewImage}
              resizeMode="contain"
            />
          )}

          {/* CLOSE BUTTON */}

          <Pressable
            onPress={handleCloseGallery}
            style={styles.galleryCloseButton}
            hitSlop={10}
          >
            <X
              size={moderateScale(26)}
              color="#FFFFFF"
              strokeWidth={2.5}
            />
          </Pressable>
        </View>
      </Modal>
    </View>
  );
};

export default HomeScreen;

// ========================================
// HOME SCREEN STYLES
// ========================================

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  statusBar: {
    backgroundColor: theme.colors.primary,
  },

  listContent: {
    paddingHorizontal: spacing(1),
    paddingBottom: spacing(5),
  },

  content: {
    paddingTop: spacing(3),
  },

  section: {
    marginTop: spacing(4),
  },

  twoColumnGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  gridItem: {
    width: '48%',
    marginBottom: spacing(3),
  },

  // GALLERY MODAL

  galleryModalContainer: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },

  galleryPreviewImage: {
    width: '100%',
    height: '100%',
  },

  galleryCloseButton: {
    position: 'absolute',
    top: moderateScale(45),
    right: moderateScale(20),
    zIndex: 10,
    width: moderateScale(42),
    height: moderateScale(42),
    borderRadius: moderateScale(21),
    backgroundColor: 'rgba(255,255,255,0.20)',
    justifyContent: 'center',
    alignItems: 'center',
  },
}));






























// import React, {useState} from 'react';

// import {
//   View,
//   FlatList,
//   StatusBar,
//   Modal,
//   Image,
//   Pressable,
// } from 'react-native';

// import {X} from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   spacing,
//   moderateScale,
// } from '../../hooks/responsive';

// // ========================================
// // COMMON COMPONENTS
// // ========================================

// import AppHeader from '../../components/common/AppHeader';

// // ========================================
// // HOME COMPONENTS
// // ========================================

// import HomeSectionHeader from '../../components/home/HomeSectionHeader';
// import HomeHeroBanner from '../../components/home/HomeHeroBanner';
// import HomeMemberBanner from '../../components/home/HomeMemberBanner';
// import HomeArticlesSection from '../../components/home/HomeArticlesSection';
// import HomeViewAllButton from '../../components/home/HomeViewAllButton';

// // ========================================
// // CARD COMPONENTS
// // ========================================

// import HomeInfoCard from '../../components/cards/HomeInfoCard';
// import HomeAssociateCard from '../../components/cards/HomeAssociateCard';
// import HomeGalleryCard from '../../components/cards/HomeGalleryCard';

// // ========================================
// // MODALS
// // ========================================

// import AssociateProfileModal from '../../components/modals/AssociateProfileModal';

// // ========================================
// // HERO BANNER DATA
// // ========================================

// const homeBannerImage = require('../../assets/images/home-banner.png');

// const homeBanners = [
//   {
//     id: '1',
//     imageSource: homeBannerImage,
//     label: 'BRAHMIN COMMUNITY',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
//   {
//     id: '2',
//     imageSource: homeBannerImage,
//     label: 'OUR HERITAGE',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
//   {
//     id: '3',
//     imageSource: homeBannerImage,
//     label: 'STAY CONNECTED',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
// ];

// // ========================================
// // ANNOUNCEMENTS DATA
// // ========================================

// const announcements = [
//   {
//     id: '1',
//     title: 'Community General Meeting',
//     date: '15 Dec 2026',
//     city: 'Jaipur',
//     description:
//       'All community members are invited to attend the upcoming general meeting.',
//     important: true,
//   },
//   {
//     id: '2',
//     title: 'Membership Registration',
//     date: '10 Dec 2026',
//     city: 'Delhi',
//     description:
//       'Registration is open for new members. Connect with our community.',
//     important: false,
//   },
// ];

// // ========================================
// // UPCOMING EVENTS DATA
// // ========================================

// const events = [
//   {
//     id: '1',
//     title: 'Brahmin Samaj Samuhik Sammelan',
//     date: '28 Dec 2026',
//     time: '10:00 AM',
//     location: 'Jaipur',
//     description:
//       'A grand community gathering to discuss social, educational and cultural initiatives.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
//     },
//   },
//   {
//     id: '2',
//     title: 'Varshik Havan & Sanskritik Karyakram',
//     date: '15 Jan 2027',
//     time: '09:00 AM',
//     location: 'Udaipur',
//     description:
//       'Annual havan and cultural program for the unity and well-being of our community.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=900',
//     },
//   },
// ];

// // ========================================
// // COMMUNITY ASSOCIATES DATA
// // ========================================

// const associates = [
//   {
//     id: '1',
//     name: 'Dr. Rajesh Sharma',
//     designation: 'President',
//     phone: '+91 98765 43210',
//     email: 'rajesh@example.com',
//     location: 'Jaipur, Rajasthan',
//     imageSource: null,
//     about:
//       'A dedicated community member and successful businessman, actively contributing to social and cultural initiatives of the community.',
//   },
//   {
//     id: '2',
//     name: 'Aditya Sharma',
//     designation: 'Secretary',
//     phone: '+91 98765 43211',
//     email: 'aditya@example.com',
//     location: 'Jaipur, Rajasthan',
//     imageSource: null,
//     about:
//       'Actively working towards community development and social initiatives.',
//   },
//   {
//     id: '3',
//     name: 'Prof. Mahesh Trivedi',
//     designation: 'Treasurer',
//     phone: '+91 98765 43212',
//     email: 'mahesh@example.com',
//     location: 'Ajmer, Rajasthan',
//     imageSource: null,
//     about:
//       'Dedicated to educational and cultural development.',
//   },
//   {
//     id: '4',
//     name: 'Amit Vyas',
//     designation: 'Member',
//     phone: '+91 98765 43213',
//     email: 'amit@example.com',
//     location: 'Jodhpur, Rajasthan',
//     imageSource: null,
//     about:
//       'Contributing to community management and social activities.',
//   },
// ];

// // ========================================
// // GALLERY DATA
// // ========================================

// const galleryImages = [
//   {
//     id: '1',
//     imageSource: {
//       uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200',
//     },
//   },
//   {
//     id: '2',
//     imageSource: {
//       uri: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200',
//     },
//   },
//   {
//     id: '3',
//     imageSource: {
//       uri: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200',
//     },
//   },
//   {
//     id: '4',
//     imageSource: {
//       uri: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200',
//     },
//   },
// ];

// // ========================================
// // ARTICLES DATA
// // Compatible with ArticleDetailsScreen
// // ========================================

// const articles = [
//   {
//     id: '1',
//     category: 'Community Update',
//     date: '26 Nov 2026',
//     title: 'Annual Brahmin Samaj Meet Announced',
//     image:
//       'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000',
//     description:
//       'The annual community meet will be held on 26 Nov 2026 in Jaipur. All members are invited to participate.',
//     content: [
//       'The annual Brahmin Samaj community meet is being organized in Jaipur to bring community members together.',
//       'The event will provide an opportunity to discuss community development, cultural activities and upcoming initiatives.',
//       'All community members are invited to participate and contribute to making this gathering successful.',
//     ],
//   },
//   {
//     id: '2',
//     category: 'Community Update',
//     date: '26 Nov 2026',
//     title: 'Annual Brahmin Samaj Meet Announced',
//     image:
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1000',
//     description:
//       'The annual community meet will be held on 26 Nov 2026 in Jaipur. All members are invited to participate.',
//     content: [
//       'The annual Brahmin Samaj community meet is being organized in Jaipur to bring community members together.',
//       'The event will provide an opportunity to discuss community development, cultural activities and upcoming initiatives.',
//       'All community members are invited to participate and contribute to making this gathering successful.',
//     ],
//   },
// ];

// // ========================================
// // HOME SCREEN
// // ========================================

// const HomeScreen = ({navigation}) => {
//   // ======================================
//   // ASSOCIATE MODAL STATES
//   // ======================================

//   const [profileVisible, setProfileVisible] = useState(false);
//   const [selectedAssociate, setSelectedAssociate] = useState(null);

//   // ======================================
//   // GALLERY MODAL STATES
//   // ======================================

//   const [galleryVisible, setGalleryVisible] = useState(false);
//   const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);

//   // ======================================
//   // COMMON NAVIGATION
//   // ======================================

//   const handleNavigation = (screenName, params) => {
//     navigation.navigate(screenName, params);
//   };

//   // ======================================
//   // ANNOUNCEMENT NAVIGATION
//   // ======================================

//   const handleAnnouncementPress = item => {
//     navigation.navigate('AnnouncementDetails', {
//       announcement: item,
//     });
//   };

//   // ======================================
//   // EVENT NAVIGATION
//   // ======================================

//   const handleEventPress = item => {
//     navigation.navigate('EventDetails', {
//       event: item,
//     });
//   };

//   // ======================================
//   // ASSOCIATE PROFILE MODAL
//   // ======================================

//   const handleViewAssociate = item => {
//     setSelectedAssociate(item);
//     setProfileVisible(true);
//   };

//   const handleCloseAssociate = () => {
//     setProfileVisible(false);
//   };

//   // ======================================
//   // ARTICLE NAVIGATION
//   // ======================================

//   const handleArticlePress = item => {
//     navigation.navigate('ArticleDetails', {
//       article: item,
//     });
//   };

//   // ======================================
//   // GALLERY IMAGE PREVIEW
//   // ======================================

//   const handleGalleryImagePress = item => {
//     setSelectedGalleryImage(item.imageSource);
//     setGalleryVisible(true);
//   };

//   const handleCloseGallery = () => {
//     setGalleryVisible(false);
//     setSelectedGalleryImage(null);
//   };

//   // ======================================
//   // HOME CONTENT
//   // ======================================

//   const renderContent = () => (
//     <View style={styles.content}>
//       {/* HERO BANNER */}

//       <HomeHeroBanner
//         data={homeBanners.map(item => ({
//           ...item,
//           onPress: () => handleNavigation('ContactUs'),
//         }))}
//       />

//       {/* LATEST ANNOUNCEMENTS */}

//       <View style={styles.section}>
//         <HomeSectionHeader title="Latest Announcements" />

//         {announcements.map(item => (
//           <HomeInfoCard
//             key={item.id}
//             date={item.date}
//             title={item.title}
//             description={item.description}
//             important={item.important}
//             onPress={() => handleAnnouncementPress(item)}
//           />
//         ))}

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Announcements')}
//         />
//       </View>

//       {/* UPCOMING EVENTS */}

//       <View style={styles.section}>
//         <HomeSectionHeader title="Upcoming Events" />

//         {events.map(item => (
//           <HomeInfoCard
//             key={item.id}
//             date={item.date}
//             title={item.title}
//             description={item.description}
//             onPress={() => handleEventPress(item)}
//           />
//         ))}

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Events')}
//         />
//       </View>

//       {/* COMMUNITY ASSOCIATES */}

//       <View style={styles.section}>
//         <HomeSectionHeader title="Community Associates" />

//         <View style={styles.twoColumnGrid}>
//           {associates.map(item => (
//             <View key={item.id} style={styles.gridItem}>
//               <HomeAssociateCard
//                 name={item.name}
//                 designation={item.designation}
//                 onPress={() => handleViewAssociate(item)}
//               />
//             </View>
//           ))}
//         </View>

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Associates')}
//         />
//       </View>

//       {/* GALLERY */}

//       <View style={styles.section}>
//         <HomeSectionHeader title="Gallery" />

//         <View style={styles.twoColumnGrid}>
//           {galleryImages.map(item => (
//             <View key={item.id} style={styles.gridItem}>
//               <HomeGalleryCard
//                 imageSource={item.imageSource}
//                 onPress={() => handleGalleryImagePress(item)}
//               />
//             </View>
//           ))}
//         </View>

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Gallery')}
//         />
//       </View>

//       {/* LATEST ARTICLES */}

//       <View style={styles.section}>
//         <HomeArticlesSection
//           articles={articles}
//           onArticlePress={handleArticlePress}
//         />

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Articles')}
//         />
//       </View>

//       {/* BECOME A MEMBER */}

//       <HomeMemberBanner
//         onPress={() =>
//           handleNavigation('MemberRegistrationScreen')
//         }
//       />
//     </View>
//   );

//   // ======================================
//   // MAIN RETURN
//   // ======================================

//   return (
//     <View style={styles.container}>
//       {/* STATUS BAR */}

//       <StatusBar
//         backgroundColor={styles.statusBar.backgroundColor}
//         barStyle="light-content"
//       />

//       {/* APP HEADER */}

//       <AppHeader
//         title="Home"
//         navigation={navigation}
//       />

//       {/* HOME CONTENT */}

//       <FlatList
//         data={[]}
//         renderItem={null}
//         ListHeaderComponent={renderContent}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//         keyExtractor={item => item.id}
//       />

//       {/* ASSOCIATE PROFILE MODAL */}

//       <AssociateProfileModal
//         visible={profileVisible}
//         associate={selectedAssociate}
//         onClose={handleCloseAssociate}
//         onSendMessage={associate => {
//           console.log('Send message:', associate.name);
//         }}
//         onContact={associate => {
//           console.log('Contact member:', associate.phone);
//         }}
//       />

//       {/* GALLERY FULL SCREEN MODAL */}

//       <Modal
//         visible={galleryVisible}
//         transparent={true}
//         animationType="fade"
//         statusBarTranslucent={true}
//         onRequestClose={handleCloseGallery}
//       >
//         <View style={styles.galleryModalContainer}>
//           {/* SELECTED IMAGE */}

//           {selectedGalleryImage && (
//             <Image
//               source={selectedGalleryImage}
//               style={styles.galleryPreviewImage}
//               resizeMode="contain"
//             />
//           )}

//           {/* CLOSE BUTTON */}

//           <Pressable
//             onPress={handleCloseGallery}
//             style={styles.galleryCloseButton}
//             hitSlop={10}
//           >
//             <X
//               size={moderateScale(26)}
//               color="#FFFFFF"
//               strokeWidth={2.5}
//             />
//           </Pressable>
//         </View>
//       </Modal>
//     </View>
//   );
// };

// export default HomeScreen;

// // ========================================
// // HOME SCREEN STYLES
// // ========================================

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   statusBar: {
//     backgroundColor: theme.colors.primary,
//   },

//   listContent: {
//     paddingHorizontal: spacing(1),
//     paddingBottom: spacing(5),
//   },

//   content: {
//     paddingTop: spacing(3),
//   },

//   section: {
//     marginTop: spacing(4),
//   },

//   twoColumnGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },

//   gridItem: {
//     width: '48%',
//     marginBottom: spacing(3),
//   },

//   // GALLERY MODAL

//   galleryModalContainer: {
//     flex: 1,
//     backgroundColor: '#000000',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   galleryPreviewImage: {
//     width: '100%',
//     height: '100%',
//   },

//   galleryCloseButton: {
//     position: 'absolute',
//     top: moderateScale(45),
//     right: moderateScale(20),
//     zIndex: 10,
//     width: moderateScale(42),
//     height: moderateScale(42),
//     borderRadius: moderateScale(21),
//     backgroundColor: 'rgba(255,255,255,0.20)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// }));




















// import React, {useState} from 'react';

// import {
//   View,
//   FlatList,
//   StatusBar,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   spacing,
// } from '../../hooks/responsive';


// // ========================================
// // COMMON COMPONENTS
// // ========================================

// import AppHeader from '../../components/common/AppHeader';


// // ========================================
// // HOME COMPONENTS
// // ========================================

// import HomeSectionHeader from '../../components/home/HomeSectionHeader';
// import HomeHeroBanner from '../../components/home/HomeHeroBanner';
// import HomeMemberBanner from '../../components/home/HomeMemberBanner';
// import HomeArticlesSection from '../../components/home/HomeArticlesSection';
// import HomeViewAllButton from '../../components/home/HomeViewAllButton';


// // ========================================
// // CARD COMPONENTS
// // ========================================

// import HomeInfoCard from '../../components/cards/HomeInfoCard';
// import HomeAssociateCard from '../../components/cards/HomeAssociateCard';
// import HomeGalleryCard from '../../components/cards/HomeGalleryCard';


// // ========================================
// // MODALS
// // ========================================

// import AssociateProfileModal from '../../components/modals/AssociateProfileModal';


// // ========================================
// // HERO BANNER DATA
// // ========================================

// const homeBannerImage = require('../../assets/images/home-banner.png');

// const homeBanners = [
//   {
//     id: '1',
//     imageSource: homeBannerImage,
//     label: 'BRAHMIN COMMUNITY',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
//   {
//     id: '2',
//     imageSource: homeBannerImage,
//     label: 'OUR HERITAGE',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
//   {
//     id: '3',
//     imageSource: homeBannerImage,
//     label: 'STAY CONNECTED',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
// ];


// // ========================================
// // ANNOUNCEMENTS DATA
// // ========================================

// const announcements = [
//   {
//     id: '1',
//     title: 'Community General Meeting',
//     date: '15 Dec 2026',
//     city: 'Jaipur',
//     description:
//       'All community members are invited to attend the upcoming general meeting.',
//     important: true,
//   },
//   {
//     id: '2',
//     title: 'Membership Registration',
//     date: '10 Dec 2026',
//     city: 'Delhi',
//     description:
//       'Registration is open for new members. Connect with our community.',
//     important: false,
//   },
// ];


// // ========================================
// // UPCOMING EVENTS DATA
// // ========================================

// const events = [
//   {
//     id: '1',
//     title: 'Brahmin Samaj Samuhik Sammelan',
//     date: '28 Dec 2026',
//     time: '10:00 AM',
//     location: 'Jaipur',
//     description:
//       'A grand community gathering to discuss social, educational and cultural initiatives.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
//     },
//   },
//   {
//     id: '2',
//     title: 'Varshik Havan & Sanskritik Karyakram',
//     date: '15 Jan 2027',
//     time: '09:00 AM',
//     location: 'Udaipur',
//     description:
//       'Annual havan and cultural program for the unity and well-being of our community.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=900',
//     },
//   },
// ];


// // ========================================
// // COMMUNITY ASSOCIATES DATA
// // ========================================

// const associates = [
//   {
//     id: '1',
//     name: 'Dr. Rajesh Sharma',
//     designation: 'President',
//     phone: '+91 98765 43210',
//     email: 'rajesh@example.com',
//     location: 'Jaipur, Rajasthan',
//     imageSource: null,
//     about:
//       'A dedicated community member and successful businessman, actively contributing to social and cultural initiatives of the community.',
//   },
//   {
//     id: '2',
//     name: 'Aditya Sharma',
//     designation: 'Secretary',
//     phone: '+91 98765 43211',
//     email: 'aditya@example.com',
//     location: 'Jaipur, Rajasthan',
//     imageSource: null,
//     about:
//       'Actively working towards community development and social initiatives.',
//   },
//   {
//     id: '3',
//     name: 'Prof. Mahesh Trivedi',
//     designation: 'Treasurer',
//     phone: '+91 98765 43212',
//     email: 'mahesh@example.com',
//     location: 'Ajmer, Rajasthan',
//     imageSource: null,
//     about:
//       'Dedicated to educational and cultural development.',
//   },
//   {
//     id: '4',
//     name: 'Amit Vyas',
//     designation: 'Member',
//     phone: '+91 98765 43213',
//     email: 'amit@example.com',
//     location: 'Jodhpur, Rajasthan',
//     imageSource: null,
//     about:
//       'Contributing to community management and social activities.',
//   },
// ];


// // ========================================
// // GALLERY DATA
// // ========================================

// const galleryImages = [
//   {id: '1'},
//   {id: '2'},
//   {id: '3'},
//   {id: '4'},
// ];


// // ========================================
// // ARTICLES DATA
// // Compatible with ArticleDetailsScreen
// // ========================================

// const articles = [
//   {
//     id: '1',
//     category: 'Community Update',
//     date: '26 Nov 2026',
//     title: 'Annual Brahmin Samaj Meet Announced',

//     image:
//       'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000',

//     description:
//       'The annual community meet will be held on 26 Nov 2026 in Jaipur. All members are invited to participate.',

//     content: [
//       'The annual Brahmin Samaj community meet is being organized in Jaipur to bring community members together.',

//       'The event will provide an opportunity to discuss community development, cultural activities and upcoming initiatives.',

//       'All community members are invited to participate and contribute to making this gathering successful.',
//     ],
//   },

//   {
//     id: '2',
//     category: 'Community Update',
//     date: '26 Nov 2026',
//     title: 'Annual Brahmin Samaj Meet Announced',

//     image:
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1000',

//     description:
//       'The annual community meet will be held on 26 Nov 2026 in Jaipur. All members are invited to participate.',

//     content: [
//       'The annual Brahmin Samaj community meet is being organized in Jaipur to bring community members together.',

//       'The event will provide an opportunity to discuss community development, cultural activities and upcoming initiatives.',

//       'All community members are invited to participate and contribute to making this gathering successful.',
//     ],
//   },
// ];


// // ========================================
// // HOME SCREEN
// // ========================================

// const HomeScreen = ({navigation}) => {

//   // ======================================
//   // ASSOCIATE MODAL STATES
//   // ======================================

//   const [profileVisible, setProfileVisible] = useState(false);

//   const [selectedAssociate, setSelectedAssociate] = useState(null);


//   // ======================================
//   // COMMON NAVIGATION
//   // ======================================

//   const handleNavigation = (screenName, params) => {
//     navigation.navigate(screenName, params);
//   };


//   // ======================================
//   // ANNOUNCEMENT NAVIGATION
//   // ======================================

//   const handleAnnouncementPress = item => {
//     navigation.navigate('AnnouncementDetails', {
//       announcement: item,
//     });
//   };


//   // ======================================
//   // EVENT NAVIGATION
//   // ======================================

//   const handleEventPress = item => {
//     navigation.navigate('EventDetails', {
//       event: item,
//     });
//   };


//   // ======================================
//   // ASSOCIATE PROFILE MODAL
//   // ======================================

//   const handleViewAssociate = item => {
//     setSelectedAssociate(item);
//     setProfileVisible(true);
//   };

//   const handleCloseAssociate = () => {
//     setProfileVisible(false);
//   };


//   // ======================================
//   // ARTICLE NAVIGATION
//   // ======================================

//   const handleArticlePress = item => {
//     navigation.navigate('ArticleDetails', {
//       article: item,
//     });
//   };


//   // ======================================
//   // HOME CONTENT
//   // ======================================

//   const renderContent = () => (

//     <View style={styles.content}>

//       {/* ================================= */}
//       {/* HERO BANNER */}
//       {/* ================================= */}

//       <HomeHeroBanner
//         data={homeBanners.map(item => ({
//           ...item,
//           onPress: () => handleNavigation('ContactUs'),
//         }))}
//       />


     
//       {/* LATEST ANNOUNCEMENTS */}
      

//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Latest Announcements"
//         />

//         {announcements.map(item => (

//           <HomeInfoCard
//             key={item.id}
//             date={item.date}
//             title={item.title}
//             description={item.description}
//             important={item.important}
//             onPress={() => handleAnnouncementPress(item)}
//           />

//         ))}

//         {/* VIEW ALL ANNOUNCEMENTS */}

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Announcements')}
//         />

//       </View>


     
//       {/* UPCOMING EVENTS */}
//       {/* ================================= */}

//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Upcoming Events"
//         />

//         {events.map(item => (

//           <HomeInfoCard
//             key={item.id}
//             date={item.date}
//             title={item.title}
//             description={item.description}
//             onPress={() => handleEventPress(item)}
//           />

//         ))}

//         {/* VIEW ALL EVENTS */}

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Events')}
//         />

//       </View>


//       {/* ================================= */}
//       {/* COMMUNITY ASSOCIATES */}
//       {/* ================================= */}

//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Community Associates"
//         />

//         <View style={styles.twoColumnGrid}>

//           {associates.map(item => (

//             <View
//               key={item.id}
//               style={styles.gridItem}>

//               <HomeAssociateCard
//                 name={item.name}
//                 designation={item.designation}
//                 onPress={() => handleViewAssociate(item)}
//               />

//             </View>

//           ))}

//         </View>

//         {/* VIEW ALL ASSOCIATES */}

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Associates')}
//         />

//       </View>


//       {/* ================================= */}
//       {/* GALLERY */}
//       {/* ================================= */}

//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Gallery"
//         />

//         <View style={styles.twoColumnGrid}>

//           {galleryImages.map(item => (

//             <View
//               key={item.id}
//               style={styles.gridItem}>

//               <HomeGalleryCard
//                 onPress={() => handleNavigation('Gallery')}
//               />

//             </View>

//           ))}

//         </View>

//         {/* VIEW ALL GALLERY */}

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Gallery')}
//         />

//       </View>


//       {/* ================================= */}
//       {/* LATEST ARTICLES */}
//       {/* ================================= */}

//       <View style={styles.section}>

//         <HomeArticlesSection
//           articles={articles}
//           onArticlePress={handleArticlePress}
//         />

//         {/* VIEW ALL ARTICLES */}

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Articles')}
//         />

//       </View>


//       {/* ================================= */}
//       {/* BECOME A MEMBER */}
//       {/* ================================= */}

//       <HomeMemberBanner
//         onPress={() =>
//           handleNavigation('MemberRegistrationScreen')
//         }
//       />

//     </View>

//   );


//   // ======================================
//   // MAIN RETURN
//   // ======================================

//   return (

//     <View style={styles.container}>

//       {/* STATUS BAR */}

//       <StatusBar
//         backgroundColor={styles.statusBar.backgroundColor}
//         barStyle="light-content"
//       />


//       {/* APP HEADER */}

//       <AppHeader
//         title="Home"
//         navigation={navigation}
//       />


//       {/* HOME CONTENT */}

//       <FlatList
//         data={[]}
//         renderItem={null}
//         ListHeaderComponent={renderContent}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//         keyExtractor={item => item.id}
//       />


//       {/* ================================= */}
//       {/* ASSOCIATE PROFILE MODAL */}
//       {/* ================================= */}

//       <AssociateProfileModal
//         visible={profileVisible}
//         associate={selectedAssociate}
//         onClose={handleCloseAssociate}

//         onSendMessage={associate => {
//           console.log('Send message:', associate.name);
//         }}

//         onContact={associate => {
//           console.log('Contact member:', associate.phone);
//         }}
//       />

//     </View>

//   );

// };

// export default HomeScreen;


// // ========================================
// // HOME SCREEN STYLES
// // ========================================

// const styles = StyleSheet.create(theme => ({

//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   statusBar: {
//     backgroundColor: theme.colors.primary,
//   },

//   listContent: {
//     paddingHorizontal: spacing(1),
//     paddingBottom: spacing(5),
//   },

//   content: {
//     paddingTop: spacing(3),
//   },

//   section: {
//     marginTop: spacing(4),
//   },

//   twoColumnGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },

//   gridItem: {
//     width: '48%',
//     marginBottom: spacing(3),
//   },

// }));
















// import React, {useState} from 'react';

// import {
//   View,
//   FlatList,
//   StatusBar,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   spacing,
// } from '../../hooks/responsive';

// import AppHeader from '../../components/common/AppHeader';

// import HomeSectionHeader from '../../components/home/HomeSectionHeader';
// import HomeHeroBanner from '../../components/home/HomeHeroBanner';
// import HomeMemberBanner from '../../components/home/HomeMemberBanner';
// import HomeArticlesSection from '../../components/home/HomeArticlesSection';

// import HomeInfoCard from '../../components/cards/HomeInfoCard';
// import HomeAssociateCard from '../../components/cards/HomeAssociateCard';
// import HomeGalleryCard from '../../components/cards/HomeGalleryCard';

// import AssociateProfileModal from '../../components/modals/AssociateProfileModal';


// // ========================================
// // HERO BANNER
// // ========================================

// const homeBannerImage = require('../../assets/images/home-banner.png');

// const homeBanners = [
//   {
//     id: '1',
//     imageSource: homeBannerImage,
//     label: 'BRAHMIN COMMUNITY',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
//   {
//     id: '2',
//     imageSource: homeBannerImage,
//     label: 'OUR HERITAGE',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
//   {
//     id: '3',
//     imageSource: homeBannerImage,
//     label: 'STAY CONNECTED',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
// ];


// // ========================================
// // ANNOUNCEMENTS
// // ========================================

// const announcements = [
//   {
//     id: '1',
//     title: 'Community General Meeting',
//     date: '15 Dec 2026',
//     city: 'Jaipur',
//     description:
//       'All community members are invited to attend the upcoming general meeting.',
//     important: true,
//   },
//   {
//     id: '2',
//     title: 'Membership Registration',
//     date: '10 Dec 2026',
//     city: 'Delhi',
//     description:
//       'Registration is open for new members. Connect with our community.',
//     important: false,
//   },
// ];


// // ========================================
// // UPCOMING EVENTS
// // ========================================

// const events = [
//   {
//     id: '1',
//     title: 'Brahmin Samaj Samuhik Sammelan',
//     date: '28 Dec 2026',
//     time: '10:00 AM',
//     location: 'Jaipur',
//     description:
//       'A grand community gathering to discuss social, educational and cultural initiatives.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
//     },
//   },
//   {
//     id: '2',
//     title: 'Varshik Havan & Sanskritik Karyakram',
//     date: '15 Jan 2027',
//     time: '09:00 AM',
//     location: 'Udaipur',
//     description:
//       'Annual havan and cultural program for the unity and well-being of our community.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=900',
//     },
//   },
// ];


// // ========================================
// // COMMUNITY ASSOCIATES
// // ========================================

// const associates = [
//   {
//     id: '1',
//     name: 'Dr. Rajesh Sharma',
//     designation: 'President',
//     phone: '+91 98765 43210',
//     email: 'rajesh@example.com',
//     location: 'Jaipur, Rajasthan',
//     imageSource: null,
//     about:
//       'A dedicated community member and successful businessman, actively contributing to social and cultural initiatives of the community.',
//   },
//   {
//     id: '2',
//     name: 'Aditya Sharma',
//     designation: 'Secretary',
//     phone: '+91 98765 43211',
//     email: 'aditya@example.com',
//     location: 'Jaipur, Rajasthan',
//     imageSource: null,
//     about:
//       'Actively working towards community development and social initiatives.',
//   },
//   {
//     id: '3',
//     name: 'Prof. Mahesh Trivedi',
//     designation: 'Treasurer',
//     phone: '+91 98765 43212',
//     email: 'mahesh@example.com',
//     location: 'Ajmer, Rajasthan',
//     imageSource: null,
//     about:
//       'Dedicated to educational and cultural development.',
//   },
//   {
//     id: '4',
//     name: 'Amit Vyas',
//     designation: 'Member',
//     phone: '+91 98765 43213',
//     email: 'amit@example.com',
//     location: 'Jodhpur, Rajasthan',
//     imageSource: null,
//     about:
//       'Contributing to community management and social activities.',
//   },
// ];


// // ========================================
// // GALLERY
// // ========================================

// const galleryImages = [
//   {id: '1'},
//   {id: '2'},
//   {id: '3'},
//   {id: '4'},
// ];


// // ========================================
// // ARTICLES
// // Compatible with ArticleDetailsScreen
// // ========================================

// const articles = [
//   {
//     id: '1',
//     category: 'Community Update',
//     date: '26 Nov 2026',
//     title: 'Annual Brahmin Samaj Meet Announced',

//     image:
//       'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000',

//     description:
//       'The annual community meet will be held on 26 Nov 2026 in Jaipur. All members are invited to participate.',

//     content: [
//       'The annual Brahmin Samaj community meet is being organized in Jaipur to bring community members together.',

//       'The event will provide an opportunity to discuss community development, cultural activities and upcoming initiatives.',

//       'All community members are invited to participate and contribute to making this gathering successful.',
//     ],
//   },

//   {
//     id: '2',
//     category: 'Community Update',
//     date: '26 Nov 2026',
//     title: 'Annual Brahmin Samaj Meet Announced',

//     image:
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1000',

//     description:
//       'The annual community meet will be held on 26 Nov 2026 in Jaipur. All members are invited to participate.',

//     content: [
//       'The annual Brahmin Samaj community meet is being organized in Jaipur to bring community members together.',

//       'The event will provide an opportunity to discuss community development, cultural activities and upcoming initiatives.',

//       'All community members are invited to participate and contribute to making this gathering successful.',
//     ],
//   },
// ];


// // ========================================
// // HOME SCREEN
// // ========================================

// const HomeScreen = ({navigation}) => {

//   // Associate Modal States
//   const [profileVisible, setProfileVisible] = useState(false);

//   const [selectedAssociate, setSelectedAssociate] = useState(null);


//   // ========================================
//   // COMMON NAVIGATION
//   // ========================================

//   const handleNavigation = (screenName, params) => {
//     navigation.navigate(screenName, params);
//   };


//   // ========================================
//   // ANNOUNCEMENT NAVIGATION
//   // ========================================

//   const handleAnnouncementPress = item => {
//     navigation.navigate('AnnouncementDetails', {
//       announcement: item,
//     });
//   };


//   // ========================================
//   // EVENT NAVIGATION
//   // ========================================

//   const handleEventPress = item => {
//     navigation.navigate('EventDetails', {
//       event: item,
//     });
//   };


//   // ========================================
//   // ASSOCIATE PROFILE MODAL
//   // ========================================

//   const handleViewAssociate = item => {
//     setSelectedAssociate(item);
//     setProfileVisible(true);
//   };

//   const handleCloseAssociate = () => {
//     setProfileVisible(false);
//   };


//   // ========================================
//   // ARTICLE NAVIGATION
//   // ========================================

//   const handleArticlePress = item => {
//     navigation.navigate('ArticleDetails', {
//       article: item,
//     });
//   };

//   const handleViewAllArticles = () => {
//     navigation.navigate('Articles');
//   };


//   // ========================================
//   // HOME CONTENT
//   // ========================================

//   const renderContent = () => (

//     <View style={styles.content}>

//       {/* HERO BANNER */}

//       <HomeHeroBanner
//         data={homeBanners.map(item => ({
//           ...item,
//           onPress: () => handleNavigation('ContactUs'),
//         }))}
//       />


//       {/* LATEST ANNOUNCEMENTS */}

//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Latest Announcements"
//           onViewAll={() => handleNavigation('Announcements')}
//         />

//         {announcements.map(item => (

//           <HomeInfoCard
//             key={item.id}
//             date={item.date}
//             title={item.title}
//             description={item.description}
//             important={item.important}
//             onPress={() => handleAnnouncementPress(item)}
//           />

//         ))}

//       </View>


//       {/* UPCOMING EVENTS */}

//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Upcoming Events"
//           onViewAll={() => handleNavigation('Events')}
//         />

//         {events.map(item => (

//           <HomeInfoCard
//             key={item.id}
//             date={item.date}
//             title={item.title}
//             description={item.description}
//             onPress={() => handleEventPress(item)}
//           />

//         ))}

//       </View>


//       {/* COMMUNITY ASSOCIATES */}

//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Community Associates"
//           onViewAll={() => handleNavigation('Associates')}
//         />

//         <View style={styles.twoColumnGrid}>

//           {associates.map(item => (

//             <View key={item.id} style={styles.gridItem}>

//               <HomeAssociateCard
//                 name={item.name}
//                 designation={item.designation}
//                 onPress={() => handleViewAssociate(item)}
//               />

//             </View>

//           ))}

//         </View>

//       </View>


//       {/* GALLERY */}

//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Gallery"
//           onViewAll={() => handleNavigation('Gallery')}
//         />

//         <View style={styles.twoColumnGrid}>

//           {galleryImages.map(item => (

//             <View key={item.id} style={styles.gridItem}>

//               <HomeGalleryCard
//                 onPress={() => handleNavigation('Gallery')}
//               />

//             </View>

//           ))}

//         </View>

//       </View>


//       {/* ARTICLES - REUSABLE COMPONENT */}

//       <HomeArticlesSection
//         articles={articles}
//         onArticlePress={handleArticlePress}
//         onViewAll={handleViewAllArticles}
//       />


//       {/* BECOME A MEMBER */}

//       <HomeMemberBanner
//         onPress={() =>
//           handleNavigation('MemberRegistrationScreen')
//         }
//       />

//     </View>

//   );


//   // ========================================
//   // MAIN RETURN
//   // ========================================

//   return (

//     <View style={styles.container}>

//       <StatusBar
//         backgroundColor={styles.statusBar.backgroundColor}
//         barStyle="light-content"
//       />


//       {/* HEADER */}

//       <AppHeader
//         title="Home"
//         navigation={navigation}
//       />


//       {/* HOME CONTENT */}

//       <FlatList
//         data={[]}
//         renderItem={null}
//         ListHeaderComponent={renderContent}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//       />


//       {/* ASSOCIATE PROFILE MODAL */}

//       <AssociateProfileModal
//         visible={profileVisible}
//         associate={selectedAssociate}
//         onClose={handleCloseAssociate}

//         onSendMessage={associate => {
//           console.log('Send message:', associate.name);
//         }}

//         onContact={associate => {
//           console.log('Contact member:', associate.phone);
//         }}
//       />

//     </View>

//   );

// };

// export default HomeScreen;


// // ========================================
// // STYLES
// // ========================================

// const styles = StyleSheet.create(theme => ({

//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   statusBar: {
//     backgroundColor: theme.colors.primary,
//   },

//   listContent: {
//     paddingHorizontal: spacing(1),
//     paddingBottom: spacing(5),
//   },

//   content: {
//     paddingTop: spacing(3),
//   },

//   section: {
//     marginTop: spacing(4),
//   },

//   twoColumnGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },

//   gridItem: {
//     width: '48%',
//     marginBottom: spacing(3),
//   },

// }));
















// import React from 'react';

// import {
//   View,
//   FlatList,
//   StatusBar,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {spacing} from '../../hooks/responsive';

// import AppHeader from '../../components/common/AppHeader';

// import HomeSectionHeader from '../../components/home/HomeSectionHeader';
// import HomeHeroBanner from '../../components/home/HomeHeroBanner';
// import HomeMemberBanner from '../../components/home/HomeMemberBanner';

// import HomeInfoCard from '../../components/cards/HomeInfoCard';
// import HomeAssociateCard from '../../components/cards/HomeAssociateCard';
// import HomeGalleryCard from '../../components/cards/HomeGalleryCard';
// import HomeArticleCard from '../../components/cards/HomeArticleCard';

// // Hero Banner Image
// const homeBannerImage = require('../../assets/images/home-banner.png');

// // Hero Banners
// const homeBanners = [
//   {
//     id: '1',
//     imageSource: homeBannerImage,
//     label: 'BRAHMIN COMMUNITY',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
//   {
//     id: '2',
//     imageSource: homeBannerImage,
//     label: 'OUR HERITAGE',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
//   {
//     id: '3',
//     imageSource: homeBannerImage,
//     label: 'STAY CONNECTED',
//     title: 'Preserving Our Heritage, Strengthening Our Community',
//     description:
//       'A unified platform to connect, collaborate and grow together.',
//     buttonTitle: 'Become a Member',
//   },
// ];

// // Latest Announcements
// const announcements = [
//   {
//     id: '1',
//     title: 'Community General Meeting',
//     date: '15 Dec 2026',
//     city: 'Jaipur',
//     description:
//       'All community members are invited to attend the upcoming general meeting.',
//     important: true,
//   },
//   {
//     id: '2',
//     title: 'Membership Registration',
//     date: '10 Dec 2026',
//     city: 'Delhi',
//     description:
//       'Registration is open for new members. Connect with our community.',
//     important: false,
//   },
// ];

// // Upcoming Events
// const events = [
//   {
//     id: '1',
//     title: 'Brahmin Samaj Samuhik Sammelan',
//     date: '28 Dec 2026',
//     time: '10:00 AM',
//     location: 'Jaipur',
//     description:
//       'A grand community gathering to discuss social, educational and cultural initiatives.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900',
//     },
//   },
//   {
//     id: '2',
//     title: 'Varshik Havan & Sanskritik Karyakram',
//     date: '15 Jan 2027',
//     time: '09:00 AM',
//     location: 'Udaipur',
//     description:
//       'Annual havan and cultural program for the unity and well-being of our community.',
//     status: 'Upcoming',
//     category: 'upcoming',
//     image: {
//       uri: 'https://images.unsplash.com/photo-1604608672516-8c4b6b3e7c4f?w=900',
//     },
//   },
// ];

// // Community Associates
// const associates = [
//   {
//     id: '1',
//     name: 'Community Associate',
//     designation: 'President',
//   },
//   {
//     id: '2',
//     name: 'Community Associate',
//     designation: 'Secretary',
//   },
//   {
//     id: '3',
//     name: 'Community Associate',
//     designation: 'Treasurer',
//   },
//   {
//     id: '4',
//     name: 'Community Associate',
//     designation: 'Member',
//   },
// ];

// // Gallery Images
// const galleryImages = [
//   {id: '1'},
//   {id: '2'},
//   {id: '3'},
//   {id: '4'},
// ];

// // Articles
// const articles = [
//   {
//     id: '1',
//     category: 'Community',
//     date: '12 Dec 2026',
//     title: 'Preserving Our Culture and Traditions',
//     description:
//       'Discover the importance of preserving our cultural values and passing them on to future generations.',
//   },
//   {
//     id: '2',
//     category: 'Heritage',
//     date: '08 Dec 2026',
//     title: 'Our Community Heritage',
//     description:
//       'Learn more about our shared history, values and community traditions.',
//   },
// ];

// const HomeScreen = ({navigation}) => {

//   // Common Navigation Handler
//   const handleNavigation = (screenName, params) => {
//     navigation.navigate(screenName, params);
//   };

//   // Announcement Details Navigation
//   const handleAnnouncementPress = item => {
//     navigation.navigate('AnnouncementDetails', {
//       announcement: item,
//     });
//   };

//   // Event Details Navigation
//   const handleEventPress = item => {
//     navigation.navigate('EventDetails', {
//       event: item,
//     });
//   };

//   const renderContent = () => (
//     <View style={styles.content}>

//       {/* Hero Banner Carousel */}
//       <HomeHeroBanner
//         data={homeBanners.map(item => ({
//           ...item,
//           onPress: () => handleNavigation('ContactUs'),
//         }))}
//       />

//       {/* Latest Announcements */}
//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Latest Announcements"
//           onViewAll={() => handleNavigation('Announcements')}
//         />

//         {announcements.map(item => (
//           <HomeInfoCard
//             key={item.id}
//             date={item.date}
//             title={item.title}
//             description={item.description}
//             important={item.important}
//             onPress={() => handleAnnouncementPress(item)}
//           />
//         ))}

//       </View>

//       {/* Upcoming Events */}
//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Upcoming Events"
//           onViewAll={() => handleNavigation('Events')}
//         />

//         {events.map(item => (
//           <HomeInfoCard
//             key={item.id}
//             date={item.date}
//             title={item.title}
//             description={item.description}
//             onPress={() => handleEventPress(item)}
//           />
//         ))}

//       </View>

//       {/* Community Associates */}
//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Community Associates"
//           onViewAll={() => handleNavigation('Associates')}
//         />

//         <View style={styles.twoColumnGrid}>
//           {associates.map(item => (
//             <View key={item.id} style={styles.gridItem}>
//               <HomeAssociateCard
//                 name={item.name}
//                 designation={item.designation}
//                 onPress={() =>
//                   handleNavigation('AssociateDetails', item)
//                 }
//               />
//             </View>
//           ))}
//         </View>

//       </View>

//       {/* Gallery */}
//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Gallery"
//           onViewAll={() => handleNavigation('Gallery')}
//         />

//         <View style={styles.twoColumnGrid}>
//           {galleryImages.map(item => (
//             <View key={item.id} style={styles.gridItem}>
//               <HomeGalleryCard
//                 onPress={() => handleNavigation('Gallery')}
//               />
//             </View>
//           ))}
//         </View>

//       </View>

//       {/* Latest Articles */}
//       <View style={styles.section}>

//         <HomeSectionHeader
//           title="Latest Articles"
//           onViewAll={() => handleNavigation('Articles')}
//         />

//         {articles.map(item => (
//           <HomeArticleCard
//             key={item.id}
//             category={item.category}
//             date={item.date}
//             title={item.title}
//             description={item.description}
//             onPress={() =>
//               handleNavigation('Articles', item)
//             }
//           />
//         ))}

//       </View>

//       {/* Become a Member */}
//       <HomeMemberBanner
//         onPress={() =>
//           handleNavigation('MemberRegistrationScreen')
//         }
//       />

//     </View>
//   );

//   return (
//     <View style={styles.container}>

//       <StatusBar
//         backgroundColor={styles.statusBar.backgroundColor}
//         barStyle="light-content"
//       />

//       {/* Common Header */}
//       <AppHeader
//         title="Home"
//         navigation={navigation}
//       />

//       {/* Home Content */}
//       <FlatList
//         data={[]}
//         renderItem={null}
//         ListHeaderComponent={renderContent}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//       />

//     </View>
//   );
// };

// export default HomeScreen;

// // Styles
// const styles = StyleSheet.create(theme => ({

//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   statusBar: {
//     backgroundColor: theme.colors.primary,
//   },

//   listContent: {
//     paddingHorizontal: spacing(1),
//     paddingBottom: spacing(5),
//   },

//   content: {
//     paddingTop: spacing(3),
//   },

//   section: {
//     marginTop: spacing(4),
//   },

//   twoColumnGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },

//   gridItem: {
//     width: '48%',
//     marginBottom: spacing(3),
//   },

// }));




















// import {
//   View,
//   Text,
//   FlatList,
//   StatusBar,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';
// import { moderateScale, fontSize, spacing } from '../../hooks/responsive';

// import AppHeader from '../../components/common/AppHeader'; 

// import HomeSectionHeader from '../../components/home/HomeSectionHeader';
// import HomeHeroBanner from '../../components/home/HomeHeroBanner';
// import HomeMemberBanner from '../../components/home/HomeMemberBanner';

// import HomeInfoCard from '../../components/cards/HomeInfoCard';
// import HomeAssociateCard from '../../components/cards/HomeAssociateCard';
// import HomeGalleryCard from '../../components/cards/HomeGalleryCard';
// import HomeArticleCard from '../../components/cards/HomeArticleCard';

// // Replace these image paths with your actual project assets.
// const homeBannerImage = require('../../assets/images/home-banner.png');

// const homeBanners = [
//   {
//     id: '1',
//     imageSource: homeBannerImage,
//     label: 'BRAHMIN COMMUNITY',
//     title: 'Preserving Our Heritage, Strengthening Our Community ',
//     description: 'A unified platform to connect, collaborateand grow together.',
//     buttonTitle: 'Become a Member',
//   },
//   {
//     id: '2',
//     imageSource: homeBannerImage,
//     label: 'OUR HERITAGE',
//     title: 'Preserving Our Heritage, Strengthening Our Community ',
//     description: 'A unified platform to connect, collaborateand grow together.',
//     buttonTitle: 'Become a Member',
//   },
//   {
//     id: '3',
//     imageSource: homeBannerImage,
//     label: 'STAY CONNECTED',
//     title: 'Preserving Our Heritage, Strengthening Our Community ',
//     description: 'A unified platform to connect, collaborateand grow together.',
//     buttonTitle: 'Become a Member',
//   },
// ];


// const announcements = [
//   {
//     id: '1',
//     date: '15 Dec 2026',
//     title: 'Community General Meeting',
//     description: 'All community members are invited to attend the upcoming general meeting.',
//     important: true,
//   },
//   {
//     id: '2',
//     date: '10 Dec 2026',
//     title: 'Membership Registration',
//     description: 'Registration is open for new members. Connect with our community.',
//     important: false,
//   },
// ];

// const events = [
//   {
//     id: '1',
//     date: '20 Dec 2026',
//     title: 'Community Gathering',
//     description: 'Join us for a day of connection, culture and celebration.',
//   },
//   {
//     id: '2',
//     date: '28 Dec 2026',
//     title: 'Cultural Celebration',
//     description: 'Celebrate our traditions and heritage with the community.',
//   },
// ];

// const associates = [
//   {
//     id: '1',
//     name: 'Community Associate',
//     designation: 'President',
//   },
//   {
//     id: '2',
//     name: 'Community Associate',
//     designation: 'Secretary',
//   },
//   {
//     id: '3',
//     name: 'Community Associate',
//     designation: 'Treasurer',
//   },
//   {
//     id: '4',
//     name: 'Community Associate',
//     designation: 'Member',
//   },
// ];

// const galleryImages = [
//   { id: '1' },
//   { id: '2' },
//   { id: '3' },
//   { id: '4' },
// ];

// const articles = [
//   {
//     id: '1',
//     category: 'Community',
//     date: '12 Dec 2026',
//     title: 'Preserving Our Culture and Traditions',
//     description: 'Discover the importance of preserving our cultural values and passing them on to future generations.',
//   },
//   {
//     id: '2',
//     category: 'Heritage',
//     date: '08 Dec 2026',
//     title: 'Our Community Heritage',
//     description: 'Learn more about our shared history, values and community traditions.',
//   },
// ];

// const HomeScreen = ({ navigation }) => {
//   const handleNavigation = (screenName, params) => {
//     navigation.navigate(screenName, params);
//   };

//   const renderContent = () => (
//   <View style={styles.content}>

//     {/* Hero Banner Carousel */}
//     <HomeHeroBanner
//       data={homeBanners.map(item => ({
//         ...item,
//         onPress: () => handleNavigation('ContactUs'),
//       }))}
//     />

//     {/* Latest Announcements */}
//     <View style={styles.section}>
//       <HomeSectionHeader
//         title="Latest Announcements"
//         onViewAll={() => handleNavigation('Announcements')}
//       />

//       {announcements.map(item => (
//         <HomeInfoCard
//           key={item.id}
//           date={item.date}
//           title={item.title}
//           description={item.description}
//           important={item.important}
//           onPress={() => handleNavigation('AnnouncementDetails', item)}
//         />
//       ))}
//     </View>

//     {/* Upcoming Events */}
//     <View style={styles.section}>
//       <HomeSectionHeader
//         title="Upcoming Events"
//         onViewAll={() => handleNavigation('Events')}
//       />

//       {events.map(item => (
//         <HomeInfoCard
//           key={item.id}
//           date={item.date}
//           title={item.title}
//           description={item.description}
//           onPress={() => handleNavigation('EventDetails', item)}
//         />
//       ))}
//     </View>

//     {/* Community Associates */}
//     <View style={styles.section}>
//       <HomeSectionHeader
//         title="Community Associates"
//         onViewAll={() => handleNavigation('Associates')}
//       />

//       <View style={styles.twoColumnGrid}>
//         {associates.map(item => (
//           <View key={item.id} style={styles.gridItem}>
//             <HomeAssociateCard
//               name={item.name}
//               designation={item.designation}
//               onPress={() => handleNavigation('AssociateDetails', item)}
//             />
//           </View>
//         ))}
//       </View>
//     </View>

//     {/* Gallery */}
//     <View style={styles.section}>
//       <HomeSectionHeader
//         title="Gallery"
//         onViewAll={() => handleNavigation('Gallery')}
//       />

//       <View style={styles.twoColumnGrid}>
//         {galleryImages.map(item => (
//           <View key={item.id} style={styles.gridItem}>
//             <HomeGalleryCard
//               onPress={() => handleNavigation('Gallery')}
//             />
//           </View>
//         ))}
//       </View>
//     </View>

//     {/* Articles */}
//     <View style={styles.section}>
//       <HomeSectionHeader
//         title="Latest Articles"
//         onViewAll={() => handleNavigation('Articles')}
//       />

//       {articles.map(item => (
//         <HomeArticleCard
//           key={item.id}
//           category={item.category}
//           date={item.date}
//           title={item.title}
//           description={item.description}
//           onPress={() => handleNavigation('Articles', item)}
//         />
//       ))}
//     </View>

//     {/* Become a Member */}
//     <HomeMemberBanner
//       onPress={() => handleNavigation('MemberRegistrationScreen')}
//     />

//   </View>
// );

  

//   return (
//     <View style={styles.container}>
//       <StatusBar
//         backgroundColor={styles.statusBar.backgroundColor}
//         barStyle="light-content"
//       />

//       <AppHeader
//         title="Home"
//         navigation={navigation}
//       />

//       <FlatList
//         data={[]}
//         renderItem={null}
//         ListHeaderComponent={renderContent}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   statusBar: {
//     backgroundColor: theme.colors.primary,
//   },

//   listContent: {
//     paddingHorizontal: spacing(1),
//     paddingBottom: spacing(5),
//   },

//   content: {
//     //backgroundColor:'red',
//     paddingTop: spacing(3),
//   },

//   section: {
    
//     marginTop: spacing(4),
//   },

//   twoColumnGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },

//   gridItem: {
//     width: '48%',
//     marginBottom: spacing(3),
//   },
// }));

// export default HomeScreen;
