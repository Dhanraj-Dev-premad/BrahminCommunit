
import React, {useCallback, useEffect, useState} from 'react';

import {
  View,
  Text,
  FlatList,
  StatusBar,
  Modal,
  Image,
  Pressable,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

import {X} from 'lucide-react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  spacing,
  moderateScale,
} from '../../hooks/responsive';

// ========================================
// API SERVICES
// ========================================

import {getAnnouncements} from '../../api/services/announcementService';
import {getEvents} from '../../api/services/eventService';
import {getAssociates} from '../../api/services/associateService';
import {getFeaturedImages} from '../../api/services/featuredImageService';
import {getArticles} from '../../api/services/articleService';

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
    labelKey: 'home.hero.label',
    titleKey: 'home.hero.title',
    descriptionKey: 'home.hero.description',
    buttonTitleKey: 'home.hero.button',
  },
  {
    id: '2',
    imageSource: homeBannerImage,
    labelKey: 'home.hero.label2',
    titleKey: 'home.hero.title',
    descriptionKey: 'home.hero.description',
    buttonTitleKey: 'home.hero.button',
  },
  {
    id: '3',
    imageSource: homeBannerImage,
    labelKey: 'home.hero.label3',
    titleKey: 'home.hero.title',
    descriptionKey: 'home.hero.description',
    buttonTitleKey: 'home.hero.button',
  },
];

// ========================================
// HELPER FUNCTIONS
// ========================================

const extractList = response => {
  if (Array.isArray(response)) {
    return response.filter(
      item => item && typeof item === 'object',
    );
  }

  if (Array.isArray(response?.data)) {
    return response.data.filter(
      item => item && typeof item === 'object',
    );
  }

  if (Array.isArray(response?.data?.data)) {
    return response.data.data.filter(
      item => item && typeof item === 'object',
    );
  }

  return [];
};

// API date to readable format
const formatDate = value => {
  if (!value) {
    return '';
  }

  const dateValue = String(value).split('T')[0];
  const [year, month, day] = dateValue.split('-');

  if (!year || !month || !day) {
    return value;
  }

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr',
    'May', 'Jun', 'Jul', 'Aug',
    'Sep', 'Oct', 'Nov', 'Dec',
  ];

  const monthName = months[Number(month) - 1];

  if (!monthName) {
    return value;
  }

  return `${day} ${monthName} ${year}`;
};

// ========================================
// HOME SCREEN
// ========================================

const HomeScreen = ({navigation}) => {

  // ======================================
  // API DATA STATES
  // ======================================

  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [associates, setAssociates] = useState([]);
  const [galleryImages, setGalleryImages] = useState([]);
  const [articles, setArticles] = useState([]);

  // ======================================
  // LOADING / REFRESH / ERROR STATES
  // ======================================

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [failedSections, setFailedSections] = useState([]);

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
  // FETCH ALL HOME APIs
  // ======================================

  const loadHomeData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const results = await Promise.allSettled([
        getAnnouncements(),
        getEvents(),
        getAssociates(),
        getFeaturedImages(),
        getArticles(),
      ]);

      const failed = [];

      // ==================================
      // ANNOUNCEMENTS
      // ==================================

      if (results[0].status === 'fulfilled') {
        setAnnouncements(
          extractList(results[0].value).map(item => ({
            ...item,
            date: formatDate(item.announcement_date),
            important:
              item.is_highlighted === true ||
              item.is_highlighted === 1 ||
              item.is_highlighted === '1',
          })),
        );
      } else {
        failed.push('Announcements');
        console.warn(
          'Announcements API Error:',
          results[0].reason,
        );
      }

      // ==================================
      // EVENTS
      // ==================================

      if (results[1].status === 'fulfilled') {
        setEvents(
          extractList(results[1].value).map(item => ({
            ...item,
            date: formatDate(item.event_date),
            time: item.event_time || '',
            location: item.location || '',
            status: 'Upcoming',
            category: 'upcoming',
            imageSource: item.image
              ? {uri: item.image}
              : null,
          })),
        );
      } else {
        failed.push('Events');
        console.warn(
          'Events API Error:',
          results[1].reason,
        );
      }

      // ==================================
      // ASSOCIATES
      // ==================================

      if (results[2].status === 'fulfilled') {
        setAssociates(
          extractList(results[2].value).map(item => ({
            ...item,
            imageSource: item.image
              ? {uri: item.image}
              : null,
          })),
        );
      } else {
        failed.push('Associates');
        console.warn(
          'Associates API Error:',
          results[2].reason,
        );
      }

      // ==================================
      // FEATURED IMAGES
      // ==================================

      if (results[3].status === 'fulfilled') {
        const featuredResponse = results[3].value;

        const imageUrls = Array.isArray(featuredResponse?.data)
          ? featuredResponse.data
          : Array.isArray(featuredResponse)
            ? featuredResponse
            : [];

        setGalleryImages(
          imageUrls
            .filter(url => typeof url === 'string' && url.trim() !== '')
            .map((url, index) => ({
              id: String(index),
              image: url,
              imageSource: {uri: url},
            })),
        );
      } else {
        failed.push('Gallery');
        console.warn(
          'Featured Images API Error:',
          results[3].reason,
        );
      }

      // ==================================
      // ARTICLES
      // ==================================

      if (results[4].status === 'fulfilled') {
        setArticles(
          extractList(results[4].value).map(item => ({
            ...item,
            category: item.category || '',
            date: formatDate(item.created_at),
            title: item.title || '',
            image: item.image || '',
            description: item.short_content || '',
            content: item.content || [],
          })),
        );
      } else {
        failed.push('Articles');
        console.warn(
          'Articles API Error:',
          results[4].reason,
        );
      }

      setFailedSections(failed);
    } catch (error) {
      console.error('Home API Error:', error);
      setFailedSections(['Home Data']);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // ======================================
  // INITIAL API CALL
  // ======================================

  useEffect(() => {
    loadHomeData();
  }, [loadHomeData]);

  // ======================================
  // PULL TO REFRESH
  // ======================================

  const handleRefresh = () => {
    loadHomeData(true);
  };

  // ======================================
  // COMMON NAVIGATION
  // ======================================

  const handleNavigation = (screenName, params) => {
    navigation.navigate(screenName, params);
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
    if (!item?.imageSource) {
      return;
    }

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

      {/* LOADING INDICATOR */}

      {loading && (
        <ActivityIndicator
          size="large"
          color={styles.statusBar.backgroundColor}
          style={styles.loader}
        />
      )}

      {/* API ERROR / RETRY */}

      {!loading && failedSections.length > 0 && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            Unable to load: {failedSections.join(', ')}
          </Text>

          <Pressable
            onPress={() => loadHomeData()}
            style={styles.retryButton}
          >
            <Text style={styles.retryText}>
              Retry
            </Text>
          </Pressable>
        </View>
      )}

      {/* HERO BANNER */}

      <HomeHeroBanner
        data={homeBanners.map(item => ({
          ...item,
          onPress: () => handleNavigation('ContactUs'),
        }))}
      />

      {/* LATEST ANNOUNCEMENTS - MAX 5 */}

      <View style={styles.section}>
        <HomeSectionHeader
          translationKey="home.latestAnnouncements"
        />

        {announcements.slice(0, 5).map(item => (
          <HomeInfoCard
            key={String(item.id)}
            date={item.date}
            title={item.title}
            description={item.description}
            important={item.important}
          />
        ))}

        <HomeViewAllButton
          onPress={() => handleNavigation('Announcements')}
        />
      </View>

      {/* UPCOMING EVENTS - MAX 5 */}

      <View style={styles.section}>
        <HomeSectionHeader
          translationKey="home.upcomingEvents"
        />

        {events.slice(0, 5).map(item => (
          <HomeInfoCard
            key={String(item.id)}
            date={item.date}
            title={item.title}
            description={item.description}
            image={item.imageSource}
            onPress={() => handleEventPress(item)}
          />
        ))}

        <HomeViewAllButton
          onPress={() => handleNavigation('Events')}
        />
      </View>

      {/* COMMUNITY ASSOCIATES - MAX 8 */}

      <View style={styles.section}>
        <HomeSectionHeader
          translationKey="home.communityAssociates"
        />

        <View style={styles.twoColumnGrid}>
          {associates.slice(0, 8).map(item => (
            <View
              key={String(item.id)}
              style={styles.gridItem}
            >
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

      {/* FEATURED IMAGE GALLERY - MAX 8 */}

      <View style={styles.section}>
        <HomeSectionHeader
          translationKey="home.gallery"
        />

        <View style={styles.twoColumnGrid}>
          {galleryImages.slice(0, 8).map(item => (
            <View
              key={String(item.id)}
              style={styles.gridItem}
            >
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

      {/* LATEST ARTICLES - MAX 5 */}

      <View style={styles.section}>
        <HomeArticlesSection
          articles={articles.slice(0, 5)}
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
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        }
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

        <Pressable
          style={styles.galleryModalContainer}
          onPress={handleCloseGallery}
        >

          <Pressable
            style={styles.galleryImageArea}
            onPress={() => {}}
          >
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

          </Pressable>
        </Pressable>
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

  loader: {
    marginVertical: spacing(3),
  },

  errorContainer: {
    padding: spacing(3),
    alignItems: 'center',
  },

  errorText: {
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: spacing(2),
  },

  retryButton: {
    paddingVertical: spacing(2),
    paddingHorizontal: spacing(4),
    backgroundColor: theme.colors.primary,
    borderRadius: moderateScale(8),
  },

  retryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  // GALLERY MODAL

  galleryModalContainer: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },

  galleryImageArea: {
    width: '100%',
    height: '100%',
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


















// import React, {useCallback, useEffect, useState} from 'react';

// import {
//   View,
//   Text,
//   FlatList,
//   StatusBar,
//   Modal,
//   Image,
//   Pressable,
//   ActivityIndicator,
//   RefreshControl,
// } from 'react-native';

// import {X} from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   spacing,
//   moderateScale,
// } from '../../hooks/responsive';

// // ========================================
// // API SERVICES
// // ========================================

// import {getAnnouncements} from '../../api/services/announcementService';
// import {getEvents} from '../../api/services/eventService';
// import {getAssociates} from '../../api/services/associateService';
// import {getFeaturedImages} from '../../api/services/featuredImageService';
// import {getArticles} from '../../api/services/articleService';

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
// // Temporary Local Data
// // ========================================

// const homeBannerImage = require('../../assets/images/home-banner.png');

// const homeBanners = [
//   {
//     id: '1',
//     imageSource: homeBannerImage,
//     labelKey: 'home.hero.label',
//     titleKey: 'home.hero.title',
//     descriptionKey: 'home.hero.description',
//     buttonTitleKey: 'home.hero.button',
//   },
//   {
//     id: '2',
//     imageSource: homeBannerImage,
//     labelKey: 'home.hero.label2',
//     titleKey: 'home.hero.title',
//     descriptionKey: 'home.hero.description',
//     buttonTitleKey: 'home.hero.button',
//   },
//   {
//     id: '3',
//     imageSource: homeBannerImage,
//     labelKey: 'home.hero.label3',
//     titleKey: 'home.hero.title',
//     descriptionKey: 'home.hero.description',
//     buttonTitleKey: 'home.hero.button',
//   },
// ];

// // ========================================
// // HELPER FUNCTIONS
// // ========================================

// const extractList = response => {
//   if (Array.isArray(response)) {
//     return response.filter(
//       item => item && typeof item === 'object',
//     );
//   }

//   if (Array.isArray(response?.data)) {
//     return response.data.filter(
//       item => item && typeof item === 'object',
//     );
//   }

//   if (Array.isArray(response?.data?.data)) {
//     return response.data.data.filter(
//       item => item && typeof item === 'object',
//     );
//   }

//   return [];
// };

// // API date to readable format
// const formatDate = value => {
//   if (!value) {
//     return '';
//   }

//   const dateValue = String(value).split('T')[0];
//   const [year, month, day] = dateValue.split('-');

//   if (!year || !month || !day) {
//     return value;
//   }

//   const months = [
//     'Jan', 'Feb', 'Mar', 'Apr',
//     'May', 'Jun', 'Jul', 'Aug',
//     'Sep', 'Oct', 'Nov', 'Dec',
//   ];

//   const monthName = months[Number(month) - 1];

//   if (!monthName) {
//     return value;
//   }

//   return `${day} ${monthName} ${year}`;
// };

// // ========================================
// // HOME SCREEN
// // ========================================

// const HomeScreen = ({navigation}) => {

//   // ======================================
//   // API DATA STATES
//   // ======================================

//   const [announcements, setAnnouncements] = useState([]);
//   const [events, setEvents] = useState([]);
//   const [associates, setAssociates] = useState([]);
//   const [galleryImages, setGalleryImages] = useState([]);
//   const [articles, setArticles] = useState([]);

//   // ======================================
//   // LOADING / REFRESH / ERROR STATES
//   // ======================================

//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [failedSections, setFailedSections] = useState([]);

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
//   // FETCH ALL HOME APIs
//   // ======================================

//   const loadHomeData = useCallback(async (isRefresh = false) => {
//     if (isRefresh) {
//       setRefreshing(true);
//     } else {
//       setLoading(true);
//     }

//     try {
//       const results = await Promise.allSettled([
//         getAnnouncements(),
//         getEvents(),
//         getAssociates(),
//         getFeaturedImages(),
//         getArticles(),
//       ]);

//       const failed = [];

//       // ==================================
//       // ANNOUNCEMENTS
//       // ==================================

//       if (results[0].status === 'fulfilled') {
//         setAnnouncements(
//           extractList(results[0].value).map(item => ({
//             ...item,
//             date: formatDate(item.announcement_date),
//             important:
//               item.is_highlighted === true ||
//               item.is_highlighted === 1 ||
//               item.is_highlighted === '1',
//           })),
//         );
//       } else {
//         failed.push('Announcements');
//         console.warn(
//           'Announcements API Error:',
//           results[0].reason,
//         );
//       }

//       // ==================================
//       // EVENTS
//       // ==================================

//       if (results[1].status === 'fulfilled') {
//         setEvents(
//           extractList(results[1].value).map(item => ({
//             ...item,
//             date: formatDate(item.event_date),
//             time: item.event_time || '',
//             location: item.location || '',
//             status: 'Upcoming',
//             category: 'upcoming',
//             imageSource: item.image
//               ? {uri: item.image}
//               : null,
//           })),
//         );
//       } else {
//         failed.push('Events');
//         console.warn(
//           'Events API Error:',
//           results[1].reason,
//         );
//       }

//       // ==================================
//       // ASSOCIATES
//       // ==================================

//       if (results[2].status === 'fulfilled') {
//         setAssociates(
//           extractList(results[2].value).map(item => ({
//             ...item,
//             imageSource: item.image
//               ? {uri: item.image}
//               : null,
//           })),
//         );
//       } else {
//         failed.push('Associates');
//         console.warn(
//           'Associates API Error:',
//           results[2].reason,
//         );
//       }

//       // ==================================
//       // FEATURED IMAGES
//       // API RETURNS ARRAY OF IMAGE URLS
//       // ==================================

//       if (results[3].status === 'fulfilled') {
//         const featuredResponse = results[3].value;

//         const imageUrls = Array.isArray(featuredResponse?.data)
//           ? featuredResponse.data
//           : Array.isArray(featuredResponse)
//             ? featuredResponse
//             : [];

//         setGalleryImages(
//           imageUrls
//             .filter(url => typeof url === 'string' && url.trim() !== '')
//             .map((url, index) => ({
//               id: String(index),
//               image: url,
//               imageSource: {uri: url},
//             })),
//         );
//       } else {
//         failed.push('Gallery');
//         console.warn(
//           'Featured Images API Error:',
//           results[3].reason,
//         );
//       }

//       // ==================================
//       // ARTICLES
//       // ==================================

//       if (results[4].status === 'fulfilled') {
//         setArticles(
//           extractList(results[4].value).map(item => ({
//             ...item,
//             category: item.category || '',
//             date: formatDate(item.created_at),
//             title: item.title || '',
//             image: item.image || '',
//             description: item.short_content || '',
//             content: item.content || [],
//           })),
//         );
//       } else {
//         failed.push('Articles');
//         console.warn(
//           'Articles API Error:',
//           results[4].reason,
//         );
//       }

//       setFailedSections(failed);
//     } catch (error) {
//       console.error('Home API Error:', error);
//       setFailedSections(['Home Data']);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   // ======================================
//   // INITIAL API CALL
//   // ======================================

//   useEffect(() => {
//     loadHomeData();
//   }, [loadHomeData]);

//   // ======================================
//   // PULL TO REFRESH
//   // ======================================

//   const handleRefresh = () => {
//     loadHomeData(true);
//   };

//   // ======================================
//   // COMMON NAVIGATION
//   // ======================================

//   const handleNavigation = (screenName, params) => {
//     navigation.navigate(screenName, params);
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
//     if (!item?.imageSource) {
//       return;
//     }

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

//       {/* LOADING INDICATOR */}

//       {loading && (
//         <ActivityIndicator
//           size="large"
//           color={styles.statusBar.backgroundColor}
//           style={styles.loader}
//         />
//       )}

//       {/* API ERROR / RETRY */}

//       {!loading && failedSections.length > 0 && (
//         <View style={styles.errorContainer}>
//           <Text style={styles.errorText}>
//             Unable to load: {failedSections.join(', ')}
//           </Text>

//           <Pressable
//             onPress={() => loadHomeData()}
//             style={styles.retryButton}
//           >
//             <Text style={styles.retryText}>
//               Retry
//             </Text>
//           </Pressable>
//         </View>
//       )}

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
//           translationKey="home.latestAnnouncements"
//         />

//         {announcements.map(item => (
//           <HomeInfoCard
//             key={String(item.id)}
//             date={item.date}
//             title={item.title}
//             description={item.description}
//             important={item.important}
//           />
//         ))}

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Announcements')}
//         />
//       </View>

//       {/* UPCOMING EVENTS */}

//       <View style={styles.section}>
//         <HomeSectionHeader
//           translationKey="home.upcomingEvents"
//         />

//         {events.map(item => (
//           <HomeInfoCard
//             key={String(item.id)}
//             date={item.date}
//             title={item.title}
//             description={item.description}
//             image={item.imageSource}
//             onPress={() => handleEventPress(item)}
//           />
//         ))}

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Events')}
//         />
//       </View>

//       {/* COMMUNITY ASSOCIATES */}

//       <View style={styles.section}>
//         <HomeSectionHeader
//           translationKey="home.communityAssociates"
//         />

//         <View style={styles.twoColumnGrid}>
//           {associates.map(item => (
//             <View
//               key={String(item.id)}
//               style={styles.gridItem}
//             >
//               <HomeAssociateCard
//                 name={item.name}
//                 designation={item.designation}
//                 imageSource={item.imageSource}
//                 onPress={() => handleViewAssociate(item)}
//               />
//             </View>
//           ))}
//         </View>

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Associates')}
//         />
//       </View>

//       {/* FEATURED IMAGE GALLERY */}

//       <View style={styles.section}>
//         <HomeSectionHeader
//           translationKey="home.gallery"
//         />

//         <View style={styles.twoColumnGrid}>
//           {galleryImages.map(item => (
//             <View
//               key={String(item.id)}
//               style={styles.gridItem}
//             >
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
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={handleRefresh}
//           />
//         }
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
//         {/* Background press closes the modal */}

//         <Pressable
//           style={styles.galleryModalContainer}
//           onPress={handleCloseGallery}
//         >

//           {/* Inner area prevents image tap from closing modal */}

//           <Pressable
//             style={styles.galleryImageArea}
//             onPress={() => {}}
//           >
//             {selectedGalleryImage && (
//               <Image
//                 source={selectedGalleryImage}
//                 style={styles.galleryPreviewImage}
//                 resizeMode="contain"
//               />
//             )}

//             {/* CLOSE BUTTON */}

//             <Pressable
//               onPress={handleCloseGallery}
//               style={styles.galleryCloseButton}
//               hitSlop={10}
//             >
//               <X
//                 size={moderateScale(26)}
//                 color="#FFFFFF"
//                 strokeWidth={2.5}
//               />
//             </Pressable>

//           </Pressable>
//         </Pressable>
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

//   loader: {
//     marginVertical: spacing(3),
//   },

//   errorContainer: {
//     padding: spacing(3),
//     alignItems: 'center',
//   },

//   errorText: {
//     color: theme.colors.text,
//     textAlign: 'center',
//     marginBottom: spacing(2),
//   },

//   retryButton: {
//     paddingVertical: spacing(2),
//     paddingHorizontal: spacing(4),
//     backgroundColor: theme.colors.primary,
//     borderRadius: moderateScale(8),
//   },

//   retryText: {
//     color: '#FFFFFF',
//     fontWeight: '600',
//   },

//   // GALLERY MODAL

//   galleryModalContainer: {
//     flex: 1,
//     backgroundColor: '#000000',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   galleryImageArea: {
//     width: '100%',
//     height: '100%',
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
//   Modal,
//   Image,
//   Pressable,
// } from 'react-native';

// import {X} from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import personImage from '../../assets/images/person.png';
// import homeGallery from '../../assets/images/homeGallery.png';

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
//     labelKey: 'home.hero.label',
//     titleKey: 'home.hero.title',
//     descriptionKey: 'home.hero.description',
//     buttonTitleKey: 'home.hero.button',
//   },
//   {
//     id: '2',
//     imageSource: homeBannerImage,
//     labelKey: 'home.hero.label2',
//     titleKey: 'home.hero.title',
//     descriptionKey: 'home.hero.description',
//     buttonTitleKey: 'home.hero.button',
//   },
//   {
//     id: '3',
//     imageSource: homeBannerImage,
//     labelKey: 'home.hero.label3',
//     titleKey: 'home.hero.title',
//     descriptionKey: 'home.hero.description',
//     buttonTitleKey: 'home.hero.button',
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
//     imageSource: personImage,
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
//     imageSource: homeGallery,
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
//     imageSource: homeGallery,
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
//     imageSource: personImage,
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
//     imageSource: personImage,
//   },
//   {
//     id: '2',
//     imageSource: homeGallery,
//   },
//   {
//     id: '3',
//     imageSource: homeGallery,
//   },
//   {
//     id: '4',
//     imageSource: personImage,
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
//         <HomeSectionHeader
//           translationKey="home.latestAnnouncements"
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

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Announcements')}
//         />
//       </View>

//       {/* UPCOMING EVENTS */}

//       <View style={styles.section}>
//         <HomeSectionHeader
//           translationKey="home.upcomingEvents"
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

//         <HomeViewAllButton
//           onPress={() => handleNavigation('Events')}
//         />
//       </View>

//       {/* COMMUNITY ASSOCIATES */}

//       <View style={styles.section}>
//         <HomeSectionHeader
//           translationKey="home.communityAssociates"
//         />

//         <View style={styles.twoColumnGrid}>
//           {associates.map(item => (
//             <View key={item.id} style={styles.gridItem}>
//               <HomeAssociateCard
//                 name={item.name}
//                 designation={item.designation}
//                 imageSource={item.imageSource}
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
//         <HomeSectionHeader
//           translationKey="home.gallery"
//         />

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
//         //  onPress={() => handleNavigation('Articles')}
//                     onPress={() => handleNavigation('LanguageSettings')}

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
//   Modal,
//   Image,
//   Pressable,
// } from 'react-native';

// import {X} from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';
// import personImage from "../../assets/images/person.png"
// import homeGallery from "../../assets/images/homeGallery.png"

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
//     imageSource: personImage,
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
//     imageSource: homeGallery,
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
//     imageSource: homeGallery,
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
//     imageSource: personImage,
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
//     imageSource: personImage
//   },
//   {
//     id: '2',
//    imageSource: homeGallery
//   },
//   {
//     id: '3',
//     imageSource: homeGallery
//   },
//   {
//     id: '4',
//     imageSource: personImage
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
//                 imageSource={item.imageSource}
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
//            onPress={() => handleNavigation('Gallery')}
//           // onPress={() => handleNavigation('FontTest')}
//         />FontTest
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
//          //  handleNavigation('LanguageSettings')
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
