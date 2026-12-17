
import React, {useCallback, useEffect, useState} from 'react';

import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
} from '../../hooks/responsive';

import {useTranslation} from 'react-i18next';
import useAppFonts from '../../hooks/useAppFonts';

import ScreenHeader from '../../components/common/ScreenHeader';

import {getGalleries} from '../../api/services/galleryService';

// ========================================
// GALLERY SCREEN
// ========================================

const GalleryScreen = ({navigation}) => {
  const {t} = useTranslation();
  const fonts = useAppFonts();

  // ======================================
  // STATES
  // ======================================

  const [galleryAlbums, setGalleryAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  // ======================================
  // FETCH GALLERY ALBUMS
  // ======================================

  const fetchGalleries = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError('');

    try {
      const response = await getGalleries();

      console.log(
        'GALLERY API RESPONSE:',
        JSON.stringify(response, null, 2),
      );

      const albums = Array.isArray(response?.data)
        ? response.data
        : [];

      const formattedAlbums = albums.map(item => ({
        id: String(item.id),
        title: item.title || '',
        coverImage:
          typeof item.cover_image === 'string'
            ? item.cover_image.trim()
            : '',
        imageFailed: false,
      }));

      console.log(
        'GALLERY IMAGE URL:',
        formattedAlbums[0]?.coverImage,
      );

      setGalleryAlbums(formattedAlbums);
    } catch (err) {
      console.log('GALLERY API ERROR:', err);
      console.log(
        'GALLERY ERROR RESPONSE:',
        err?.response?.data,
      );

      setError('Unable to load gallery. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // ======================================
  // INITIAL API CALL
  // ======================================

  useEffect(() => {
    fetchGalleries();
  }, [fetchGalleries]);

  // ======================================
  // REFRESH
  // ======================================

  const handleRefresh = () => {
    fetchGalleries(true);
  };

  // ======================================
  // ALBUM NAVIGATION
  // ======================================

  const handleAlbumPress = album => {
    navigation.navigate('GalleryAlbum', {
      album,
    });
  };

  // ======================================
  // IMAGE LOAD SUCCESS
  // ======================================

  const handleImageLoad = url => {
    console.log('GALLERY IMAGE LOADED:', url);
  };

  // ======================================
  // IMAGE LOAD ERROR
  // ======================================

  const handleImageError = (item, imageError) => {
    console.log('GALLERY IMAGE FAILED:', item.coverImage);
    console.log(
      'GALLERY IMAGE ERROR DETAILS:',
      imageError?.nativeEvent,
    );

    setGalleryAlbums(previous =>
      previous.map(album =>
        album.id === item.id
          ? {...album, imageFailed: true}
          : album,
      ),
    );
  };

  // ======================================
  // RENDER ALBUM ITEM
  // ======================================

  const renderAlbumItem = ({item}) => (
    <Pressable
      style={styles.albumCard}
      onPress={() => handleAlbumPress(item)}
      android_ripple={{color: '#E8D8C8'}}>

      {item.coverImage && !item.imageFailed ? (
        <Image
          source={{
            uri: item.coverImage,
          }}
          style={styles.albumImage}
          resizeMode="cover"
          onLoad={() => handleImageLoad(item.coverImage)}
          onError={event =>
            handleImageError(item, event)
          }
        />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderText}>
            No Image
          </Text>
        </View>
      )}

      <View style={styles.albumTitleContainer}>
        <Text
          numberOfLines={2}
          style={[
            styles.albumTitle,
            {fontFamily: fonts.medium},
          ]}>
          {item.title}
        </Text>
      </View>

    </Pressable>
  );

  // ======================================
  // MAIN RETURN
  // ======================================

  return (
    <View style={styles.container}>

      <StatusBar
        backgroundColor="#61230F"
        barStyle="light-content"
      />

      <ScreenHeader
        title={t('gallery.title')}
        navigation={navigation}
      />

      {/* LOADING */}

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator
            size="large"
            color="#61230F"
          />
        </View>
      ) : error ? (

        /* ERROR */

        <View style={styles.centerContainer}>
          <Text style={styles.messageText}>
            {error}
          </Text>

          <Pressable
            style={styles.retryButton}
            onPress={() => fetchGalleries()}>
            <Text style={styles.retryText}>
              Retry
            </Text>
          </Pressable>
        </View>

      ) : (

        /* GALLERY ALBUMS */

        <FlatList
          data={galleryAlbums}
          renderItem={renderAlbumItem}
          keyExtractor={item => item.id}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.galleryContainer}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
            />
          }
          ListEmptyComponent={
            <View style={styles.centerContainer}>
              <Text style={styles.messageText}>
                No gallery albums available.
              </Text>
            </View>
          }
        />

      )}

    </View>
  );
};

export default GalleryScreen;

// ========================================
// STYLES
// ========================================

const styles = StyleSheet.create(theme => ({

  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  galleryContainer: {
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(22),
    paddingBottom: moderateScale(25),
    flexGrow: 1,
  },

  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: moderateScale(12),
  },

  albumCard: {
    width: '48.5%',
    backgroundColor: '#FFF9ED',
    borderWidth: 1,
    borderColor: '#E8DDD0',
    overflow: 'hidden',
  },

  albumImage: {
    width: '100%',
    height: moderateScale(145),
    backgroundColor: '#E8DDD0',
  },

  imagePlaceholder: {
    width: '100%',
    height: moderateScale(145),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E8DDD0',
  },

  placeholderText: {
    color: '#61230F',
    fontSize: fontSize(12),
  },

  albumTitleContainer: {
    minHeight: moderateScale(40),
    justifyContent: 'center',
    paddingHorizontal: moderateScale(9),
    paddingVertical: moderateScale(5),
  },

  albumTitle: {
    fontSize: fontSize(11),
    color: '#61230F',
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: moderateScale(20),
  },

  messageText: {
    fontSize: fontSize(14),
    color: theme.colors.text,
    textAlign: 'center',
  },

  retryButton: {
    marginTop: moderateScale(15),
    backgroundColor: '#61230F',
    paddingHorizontal: moderateScale(22),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(6),
  },

  retryText: {
    color: '#FFFFFF',
    fontSize: fontSize(13),
    fontWeight: '600',
  },

}));











// import React, {useCallback, useEffect, useState} from 'react';

// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   Pressable,
//   StatusBar,
//   ActivityIndicator,
//   RefreshControl,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import {useTranslation} from 'react-i18next';
// import useAppFonts from '../../hooks/useAppFonts';

// import ScreenHeader from '../../components/common/ScreenHeader';

// import {getGalleries} from '../../api/services/galleryService';

// // ========================================
// // GALLERY SCREEN
// // ========================================

// const GalleryScreen = ({navigation}) => {
//   const {t} = useTranslation();
//   const fonts = useAppFonts();

//   // ======================================
//   // STATES
//   // ======================================

//   const [galleryAlbums, setGalleryAlbums] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState('');

//   // ======================================
//   // FETCH GALLERY ALBUMS
//   // ======================================

//   const fetchGalleries = useCallback(async (isRefresh = false) => {
//     if (isRefresh) {
//       setRefreshing(true);
//     } else {
//       setLoading(true);
//     }

//     setError('');

//     try {
//       const response = await getGalleries();

//       console.log(
//         'Gallery API Response:',
//         JSON.stringify(response, null, 2),
//       );

//       const albums = Array.isArray(response?.data)
//         ? response.data
//         : [];

//       const formattedAlbums = albums.map(item => ({
//         id: String(item.id),
//         title: item.title || '',
//         coverImage:
//           typeof item.cover_image === 'string'
//             ? item.cover_image.trim()
//             : '',
//       }));

//       console.log('Formatted Gallery Albums:', formattedAlbums);

//       setGalleryAlbums(formattedAlbums);
//     } catch (err) {
//       console.log('Gallery API Error:', err);
//       console.log('Gallery API Error Response:', err?.response?.data);

//       setError('Unable to load gallery. Please try again.');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   // ======================================
//   // INITIAL API CALL
//   // ======================================

//   useEffect(() => {
//     fetchGalleries();
//   }, [fetchGalleries]);

//   // ======================================
//   // REFRESH
//   // ======================================

//   const handleRefresh = () => {
//     fetchGalleries(true);
//   };

//   // ======================================
//   // ALBUM NAVIGATION
//   // ======================================

//   const handleAlbumPress = album => {
//     navigation.navigate('GalleryAlbum', {
//       album,
//     });
//   };

//   // ======================================
//   // IMAGE ERROR HANDLER
//   // ======================================

//   const handleImageError = (item, imageError) => {
//     console.log('Gallery Image Failed:', item.coverImage);
//     console.log('Image Error:', imageError?.nativeEvent);
//   };

//   // ======================================
//   // RENDER ALBUM ITEM
//   // ======================================

//   const renderAlbumItem = ({item}) => (
//     <Pressable
//       style={styles.albumCard}
//       onPress={() => handleAlbumPress(item)}
//       android_ripple={{color: '#E8D8C8'}}>

//       {item.coverImage ? (
//         <Image
//           source={{
//             uri: item.coverImage,
//           }}
//           style={styles.albumImage}
//           resizeMode="cover"
//           onLoad={() => {
//             console.log('Gallery Image Loaded:', item.coverImage);
//           }}
//           onError={error => {
//             handleImageError(item, error);
//           }}
//         />
//       ) : (
//         <View style={styles.imagePlaceholder}>
//           <Text style={styles.placeholderText}>
//             No Image
//           </Text>
//         </View>
//       )}

//       <View style={styles.albumTitleContainer}>
//         <Text
//           numberOfLines={2}
//           style={[
//             styles.albumTitle,
//             {fontFamily: fonts.medium},
//           ]}>
//           {item.title}
//         </Text>
//       </View>

//     </Pressable>
//   );

//   // ======================================
//   // MAIN RETURN
//   // ======================================

//   return (
//     <View style={styles.container}>

//       <StatusBar
//         backgroundColor="#61230F"
//         barStyle="light-content"
//       />

//       <ScreenHeader
//         title={t('gallery.title')}
//         navigation={navigation}
//       />

//       {/* LOADING */}

//       {loading ? (
//         <View style={styles.centerContainer}>
//           <ActivityIndicator
//             size="large"
//             color="#61230F"
//           />
//         </View>
//       ) : error ? (

//         /* ERROR */

//         <View style={styles.centerContainer}>
//           <Text style={styles.messageText}>
//             {error}
//           </Text>

//           <Pressable
//             style={styles.retryButton}
//             onPress={() => fetchGalleries()}>
//             <Text style={styles.retryText}>
//               Retry
//             </Text>
//           </Pressable>
//         </View>

//       ) : (

//         /* GALLERY ALBUMS */

//         <FlatList
//           data={galleryAlbums}
//           renderItem={renderAlbumItem}
//           keyExtractor={item => item.id}
//           numColumns={2}
//           showsVerticalScrollIndicator={false}
//           columnWrapperStyle={styles.columnWrapper}
//           contentContainerStyle={styles.galleryContainer}
//           refreshControl={
//             <RefreshControl
//               refreshing={refreshing}
//               onRefresh={handleRefresh}
//             />
//           }
//           ListEmptyComponent={
//             <View style={styles.centerContainer}>
//               <Text style={styles.messageText}>
//                 No gallery albums available.
//               </Text>
//             </View>
//           }
//         />

//       )}

//     </View>
//   );
// };

// export default GalleryScreen;

// // ========================================
// // STYLES
// // ========================================

// const styles = StyleSheet.create(theme => ({

//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   galleryContainer: {
//     paddingHorizontal: moderateScale(16),
//     paddingTop: moderateScale(22),
//     paddingBottom: moderateScale(25),
//     flexGrow: 1,
//   },

//   columnWrapper: {
//     justifyContent: 'space-between',
//     marginBottom: moderateScale(12),
//   },

//   albumCard: {
//     width: '48.5%',
//     backgroundColor: '#FFF9ED',
//     borderWidth: 1,
//     borderColor: '#E8DDD0',
//     overflow: 'hidden',
//   },

//   albumImage: {
//     width: '100%',
//     height: moderateScale(145),
//     backgroundColor: '#E8DDD0',
//   },

//   imagePlaceholder: {
//     width: '100%',
//     height: moderateScale(145),
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#E8DDD0',
//   },

//   placeholderText: {
//     color: '#61230F',
//     fontSize: fontSize(12),
//   },

//   albumTitleContainer: {
//     minHeight: moderateScale(40),
//     justifyContent: 'center',
//     paddingHorizontal: moderateScale(9),
//     paddingVertical: moderateScale(5),
//   },

//   albumTitle: {
//     fontSize: fontSize(11),
//     color: '#61230F',
//   },

//   centerContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: moderateScale(20),
//   },

//   messageText: {
//     fontSize: fontSize(14),
//     color: theme.colors.text,
//     textAlign: 'center',
//   },

//   retryButton: {
//     marginTop: moderateScale(15),
//     backgroundColor: '#61230F',
//     paddingHorizontal: moderateScale(22),
//     paddingVertical: moderateScale(10),
//     borderRadius: moderateScale(6),
//   },

//   retryText: {
//     color: '#FFFFFF',
//     fontSize: fontSize(13),
//     fontWeight: '600',
//   },

// }));




// import React from 'react';

// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   Pressable,
//   StatusBar,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import {useTranslation} from 'react-i18next';
// import useAppFonts from '../../hooks/useAppFonts';

// import ScreenHeader from '../../components/common/ScreenHeader';

// // ========================================
// // GALLERY ALBUM DATA
// // ========================================

// const galleryAlbums = [
//   {
//     id: '1',
//     title: 'Annual Meet',
//     cardTitle: 'Annual Meet venue',
//     coverImage:
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
//       'https://images.unsplash.com/photo-1604608672516-5e5e7c9c1f4d?w=800',
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
//       'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
//     ],
//   },
//   {
//     id: '2',
//     title: 'Annual Meet Highlights',
//     cardTitle: 'Annual Meet highlights',
//     coverImage:
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
//     ],
//   },
//   {
//     id: '3',
//     title: 'Product Launch',
//     cardTitle: 'Product launch hall',
//     coverImage:
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
//     ],
//   },
//   {
//     id: '4',
//     title: 'Design Summit',
//     cardTitle: 'Design summit auditorium',
//     coverImage:
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
//       'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
//     ],
//   },
//   {
//     id: '5',
//     title: 'Cultural Activities',
//     cardTitle: 'Cultural activities',
//     coverImage:
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
//     ],
//   },
//   {
//     id: '6',
//     title: 'Community Gathering',
//     cardTitle: 'Community gathering',
//     coverImage:
//       'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
//     ],
//   },
// ];

// // ========================================
// // GALLERY SCREEN
// // ========================================

// const GalleryScreen = ({navigation}) => {
//   const {t} = useTranslation();
//   const fonts = useAppFonts();

//   const handleAlbumPress = album => {
//     navigation.navigate('GalleryAlbum', {
//       album,
//     });
//   };

//   const renderAlbumItem = ({item}) => (
//     <Pressable
//       style={styles.albumCard}
//       onPress={() => handleAlbumPress(item)}
//       android_ripple={{color: '#E8D8C8'}}>

//       <Image
//         source={{uri: item.coverImage}}
//         style={styles.albumImage}
//         resizeMode="cover"
//       />

//       <View style={styles.albumTitleContainer}>
//         <Text
//           numberOfLines={1}
//           style={[
//             styles.albumTitle,
//             {fontFamily: fonts.medium},
//           ]}>
//           {item.cardTitle}
//         </Text>
//       </View>

//     </Pressable>
//   );

//   return (
//     <View style={styles.container}>
//       <StatusBar
//         backgroundColor="#61230F"
//         barStyle="light-content"
//       />

//       <ScreenHeader
//         title={t('gallery.title')}
//         navigation={navigation}
//       />

//       <FlatList
//         data={galleryAlbums}
//         renderItem={renderAlbumItem}
//         keyExtractor={item => item.id}
//         numColumns={2}
//         showsVerticalScrollIndicator={false}
//         columnWrapperStyle={styles.columnWrapper}
//         contentContainerStyle={styles.galleryContainer}
//       />
//     </View>
//   );
// };

// export default GalleryScreen;

// // ========================================
// // STYLES
// // ========================================

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   galleryContainer: {
//     paddingHorizontal: moderateScale(16),
//     paddingTop: moderateScale(22),
//     paddingBottom: moderateScale(25),
//   },

//   columnWrapper: {
//     justifyContent: 'space-between',
//     marginBottom: moderateScale(12),
//   },

//   albumCard: {
//     width: '48.5%',
//     backgroundColor: '#FFF9ED',
//     borderWidth: 1,
//     borderColor: '#E8DDD0',
//     overflow: 'hidden',
//   },

//   albumImage: {
//     width: '100%',
//     height: moderateScale(145),
//   },

//   albumTitleContainer: {
//     minHeight: moderateScale(30),
//     justifyContent: 'center',
//     paddingHorizontal: moderateScale(9),
//     paddingVertical: moderateScale(5),
//   },

//   albumTitle: {
//     fontSize: fontSize(11),
//     color: '#61230F',
//   },
// }));

















// import React from 'react';

// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   Pressable,
//   StatusBar,
// } from 'react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import ScreenHeader from '../../components/common/ScreenHeader';

// // ========================================
// // GALLERY ALBUM DATA
// // ========================================

// const galleryAlbums = [
//   {
//     id: '1',
//     title: 'Annual Meet',
//     cardTitle: 'Annual Meet venue',
//     coverImage:
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
//       'https://images.unsplash.com/photo-1604608672516-5e5e7c9c1f4d?w=800',
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
//       'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
//     ],
//   },
//   {
//     id: '2',
//     title: 'Annual Meet Highlights',
//     cardTitle: 'Annual Meet highlights',
//     coverImage:
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
//     ],
//   },
//   {
//     id: '3',
//     title: 'Product Launch',
//     cardTitle: 'Product launch hall',
//     coverImage:
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
//     ],
//   },
//   {
//     id: '4',
//     title: 'Design Summit',
//     cardTitle: 'Design summit auditorium',
//     coverImage:
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
//       'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
//     ],
//   },
//   {
//     id: '5',
//     title: 'Cultural Activities',
//     cardTitle: 'Cultural activities',
//     coverImage:
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
//     ],
//   },
//   {
//     id: '6',
//     title: 'Community Gathering',
//     cardTitle: 'Community gathering',
//     coverImage:
//       'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600',
//     images: [
//       'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
//       'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
//       'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
//     ],
//   },
// ];

// // ========================================
// // GALLERY SCREEN
// // ========================================

// const GalleryScreen = ({navigation}) => {
//   const handleAlbumPress = album => {
//     navigation.navigate('GalleryAlbum', {
//       album,
//     });
//   };

//   const renderAlbumItem = ({item}) => (
//     <Pressable
//       style={styles.albumCard}
//       onPress={() => handleAlbumPress(item)}
//       android_ripple={{color: '#E8D8C8'}}>

//       <Image
//         source={{uri: item.coverImage}}
//         style={styles.albumImage}
//         resizeMode="cover"
//       />

//       <View style={styles.albumTitleContainer}>
//         <Text
//           numberOfLines={1}
//           style={styles.albumTitle}>
//           {item.cardTitle}
//         </Text>
//       </View>

//     </Pressable>
//   );

//   return (
//     <View style={styles.container}>
//       <StatusBar
//         backgroundColor="#61230F"
//         barStyle="light-content"
//       />

//       <ScreenHeader
//         title="Gallery"
//         navigation={navigation}
//       />

//       <FlatList
//         data={galleryAlbums}
//         renderItem={renderAlbumItem}
//         keyExtractor={item => item.id}
//         numColumns={2}
//         showsVerticalScrollIndicator={false}
//         columnWrapperStyle={styles.columnWrapper}
//         contentContainerStyle={styles.galleryContainer}
//       />
//     </View>
//   );
// };

// export default GalleryScreen;

// // ========================================
// // STYLES
// // ========================================

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   galleryContainer: {
//     paddingHorizontal: moderateScale(16),
//     paddingTop: moderateScale(22),
//     paddingBottom: moderateScale(25),
//   },

//   columnWrapper: {
//     justifyContent: 'space-between',
//     marginBottom: moderateScale(12),
//   },

//   albumCard: {
//     width: '48.5%',
//     backgroundColor: '#FFF9ED',
//     borderWidth: 1,
//     borderColor: '#E8DDD0',
//     overflow: 'hidden',
//   },

//   albumImage: {
//     width: '100%',
//     height: moderateScale(145),
//   },

//   albumTitleContainer: {
//     minHeight: moderateScale(30),
//     justifyContent: 'center',
//     paddingHorizontal: moderateScale(9),
//     paddingVertical: moderateScale(5),
//   },

//   albumTitle: {
//     fontFamily: theme.typography.fontFamily.medium,
//     fontSize: fontSize(11),
//     color: '#61230F',
//   },
// }));













// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   Pressable,
//   Modal,
//   StatusBar,
// } from 'react-native';

// import {
//   Image as ImageIcon,
//   CirclePlay,
//   X,
//   Play,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import ScreenHeader from '../../components/common/ScreenHeader';

// const photos = [
//   {
//     id: '1',
//     title: 'Brahmin Samaj Sammelan',
//     image:
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600',
//   },
//   {
//     id: '2',
//     title: 'Community Celebration',
//     image:
//       'https://images.unsplash.com/photo-1604608672516-5e5e7c9c1f4d?w=600',
//   },
//   {
//     id: '3',
//     title: 'Community Meeting',
//     image:
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600',
//   },
//   {
//     id: '4',
//     title: 'Havan Ceremony',
//     image:
//       'https://images.unsplash.com/photo-1604608672516-5e5e7c9c1f4d?w=600',
//   },
//   {
//     id: '5',
//     title: 'Cultural Activities',
//     image:
//       'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600',
//   },
//   {
//     id: '6',
//     title: 'Temple Visit',
//     image:
//       'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=600',
//   },
// ];

// const videos = [
//   {
//     id: '1',
//     title: 'Annual Community Celebration',
//     image:
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600',
//   },
//   {
//     id: '2',
//     title: 'Cultural Programme',
//     image:
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600',
//   },
//   {
//     id: '3',
//     title: 'Traditional Ceremony',
//     image:
//       'https://images.unsplash.com/photo-1604608672516-5e5e7c9c1f4d?w=600',
//   },
//   {
//     id: '4',
//     title: 'Community Gathering',
//     image:
//       'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600',
//   },
// ];

// const GalleryScreen = ({navigation}) => {
//   const [activeTab, setActiveTab] = useState('photos');
//   const [selectedItem, setSelectedItem] = useState(null);

//   const galleryData =
//     activeTab === 'photos' ? photos : videos;

//   const renderGalleryItem = ({item}) => (
//     <Pressable
//       style={styles.imageCard}
//       onPress={() => setSelectedItem(item)}>

//       <Image
//         source={{uri: item.image}}
//         style={styles.galleryImage}
//         resizeMode="cover"
//       />

//       {activeTab === 'videos' && (
//         <View style={styles.playOverlay}>
//           <CirclePlay
//             size={moderateScale(38)}
//             color="#FFFFFF"
//             fill="rgba(96,13,25,0.75)"
//           />
//         </View>
//       )}
//     </Pressable>
//   );

//   return (
//     <View style={styles.container}>
//       <StatusBar
//         backgroundColor="#61230F"
//         barStyle="light-content"
//       />

//       <ScreenHeader
//         title="Gallery"
//         navigation={navigation}
//       />

//       {/* TABS */}
//       <View style={styles.tabContainer}>
//         <Pressable
//           style={[
//             styles.tab,
//             activeTab === 'photos' && styles.activeTab,
//           ]}
//           onPress={() => setActiveTab('photos')}>

//           <ImageIcon
//             size={moderateScale(16)}
//             color={
//               activeTab === 'photos'
//                 ? '#FFFFFF'
//                 : '#61230F'
//             }
//           />

//           <Text
//             style={[
//               styles.tabText,
//               activeTab === 'photos' && styles.activeTabText,
//             ]}>
//             Photos
//           </Text>
//         </Pressable>

//         <Pressable
//           style={[
//             styles.tab,
//             activeTab === 'videos' && styles.activeTab,
//           ]}
//           onPress={() => setActiveTab('videos')}>

//           <CirclePlay
//             size={moderateScale(16)}
//             color={
//               activeTab === 'videos'
//                 ? '#FFFFFF'
//                 : '#61230F'
//             }
//           />

//           <Text
//             style={[
//               styles.tabText,
//               activeTab === 'videos' && styles.activeTabText,
//             ]}>
//             Videos
//           </Text>
//         </Pressable>
//       </View>

//       {/* GALLERY GRID */}
//       <FlatList
//         key={activeTab}
//         data={galleryData}
//         renderItem={renderGalleryItem}
//         keyExtractor={item => item.id}
//         numColumns={2}
//         showsVerticalScrollIndicator={false}
//         columnWrapperStyle={styles.columnWrapper}
//         contentContainerStyle={styles.galleryContainer}
//       />

//       {/* IMAGE PREVIEW MODAL */}
//       <Modal
//         visible={!!selectedItem}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setSelectedItem(null)}>

//         <View style={styles.modalContainer}>
//           <Pressable
//             style={styles.closeButton}
//             onPress={() => setSelectedItem(null)}>

//             <X
//               size={moderateScale(26)}
//               color="#FFFFFF"
//             />
//           </Pressable>

//           {selectedItem && (
//             <>
//               <Image
//                 source={{uri: selectedItem.image}}
//                 style={styles.previewImage}
//                 resizeMode="contain"
//               />

//               <Text style={styles.previewTitle}>
//                 {selectedItem.title}
//               </Text>

//               {activeTab === 'videos' && (
//                 <View style={styles.videoNote}>
//                   <Play
//                     size={moderateScale(15)}
//                     color="#FFFFFF"
//                   />

//                   <Text style={styles.videoNoteText}>
//                     Video playback is not connected yet.
//                   </Text>
//                 </View>
//               )}
//             </>
//           )}
//         </View>
//       </Modal>
//     </View>
//   );
// };

// export default GalleryScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   tabContainer: {
//     flexDirection: 'row',
//     paddingHorizontal: moderateScale(16),
//     paddingTop: moderateScale(18),
//     paddingBottom: moderateScale(10),
//     gap: moderateScale(12),
//   },

//   tab: {
//     flex: 1,
//     height: moderateScale(42),
//     backgroundColor: '#F2E9E0',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: moderateScale(8),
//   },

//   activeTab: {
//     backgroundColor: '#61230F',
//   },

//   tabText: {
//     fontFamily: theme.typography.fontFamily.medium,
//     fontSize: fontSize(14),
//     color: '#61230F',
//   },

//   activeTabText: {
//     color: '#FFFFFF',
//   },

//   galleryContainer: {
//     paddingHorizontal: moderateScale(16),
//     paddingTop: moderateScale(10),
//     paddingBottom: moderateScale(25),
//   },

//   columnWrapper: {
//     justifyContent: 'space-between',
//     marginBottom: moderateScale(12),
//   },

//   imageCard: {
//     width: '48.5%',
//     height: moderateScale(163),
//     backgroundColor: '#E8DDD0',
//     overflow: 'hidden',
//   },

//   galleryImage: {
//     width: '100%',
//     height: '100%',
//   },

//   playOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.12)',
//   },

//   modalContainer: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.95)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: moderateScale(15),
//   },

//   closeButton: {
//     position: 'absolute',
//     top: moderateScale(45),
//     right: moderateScale(20),
//     zIndex: 2,
//     padding: moderateScale(10),
//   },

//   previewImage: {
//     width: '100%',
//     height: '65%',
//   },

//   previewTitle: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     color: '#FFFFFF',
//     fontSize: fontSize(17),
//     marginTop: moderateScale(20),
//     textAlign: 'center',
//   },

//   videoNote: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(8),
//     marginTop: moderateScale(12),
//   },

//   videoNoteText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     color: '#FFFFFF',
//     fontSize: fontSize(12),
//   },
// }));













// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   Pressable,
//   Modal,
//   StatusBar,
// } from 'react-native';

// import {
//   Image as ImageIcon,
//   CirclePlay,
//   X,
//   Play,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import ScreenHeader from '../../components/common/ScreenHeader';

// const photos = [
//   {
//     id: '1',
//     title: 'Brahmin Samaj Sammelan',
//     image:
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600',
//   },
//   {
//     id: '2',
//     title: 'Community Celebration',
//     image:
//       'https://images.unsplash.com/photo-1604608672516-5e5e7c9c1f4d?w=600',
//   },
//   {
//     id: '3',
//     title: 'Community Meeting',
//     image:
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600',
//   },
//   {
//     id: '4',
//     title: 'Havan Ceremony',
//     image:
//       'https://images.unsplash.com/photo-1604608672516-5e5e7c9c1f4d?w=600',
//   },
//   {
//     id: '5',
//     title: 'Cultural Activities',
//     image:
//       'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600',
//   },
//   {
//     id: '6',
//     title: 'Temple Visit',
//     image:
//       'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=600',
//   },
// ];

// const videos = [
//   {
//     id: '1',
//     title: 'Annual Community Celebration',
//     image:
//       'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600',
//   },
//   {
//     id: '2',
//     title: 'Cultural Programme',
//     image:
//       'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600',
//   },
//   {
//     id: '3',
//     title: 'Traditional Ceremony',
//     image:
//       'https://images.unsplash.com/photo-1604608672516-5e5e7c9c1f4d?w=600',
//   },
//   {
//     id: '4',
//     title: 'Community Gathering',
//     image:
//       'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600',
//   },
// ];

// const GalleryScreen = ({navigation}) => {
//   const [activeTab, setActiveTab] = useState('photos');
//   const [selectedItem, setSelectedItem] = useState(null);

//   const galleryData =
//     activeTab === 'photos' ? photos : videos;

//   const renderGalleryItem = ({item}) => (
//     <Pressable
//       style={styles.imageCard}
//       onPress={() => setSelectedItem(item)}>

//       <Image
//         source={{uri: item.image}}
//         style={styles.galleryImage}
//         resizeMode="cover"
//       />

//       {activeTab === 'videos' && (
//         <View style={styles.playOverlay}>
//           <CirclePlay
//             size={moderateScale(38)}
//             color="#FFFFFF"
//             fill="rgba(96,13,25,0.75)"
//           />
//         </View>
//       )}

//     </Pressable>
//   );

//   return (
//     <View style={styles.container}>
//       <StatusBar
//         backgroundColor="#61230F"
//         barStyle="light-content"
//       />

//       <ScreenHeader
//         title="Gallery"
//         navigation={navigation}
//       />

//       {/* TABS */}

//       <View style={styles.tabContainer}>

//         <Pressable
//           style={[
//             styles.tab,
//             activeTab === 'photos' && styles.activeTab,
//           ]}
//           onPress={() => setActiveTab('photos')}>

//           <ImageIcon
//             size={moderateScale(16)}
//             color={
//               activeTab === 'photos'
//                 ? '#FFFFFF'
//                 : '#61230F'
//             }
//           />

//           <Text
//             style={[
//               styles.tabText,
//               activeTab === 'photos' && styles.activeTabText,
//             ]}>
//             Photos
//           </Text>

//         </Pressable>

//         <Pressable
//           style={[
//             styles.tab,
//             activeTab === 'videos' && styles.activeTab,
//           ]}
//           onPress={() => setActiveTab('videos')}>

//           <CirclePlay
//             size={moderateScale(16)}
//             color={
//               activeTab === 'videos'
//                 ? '#FFFFFF'
//                 : '#61230F'
//             }
//           />

//           <Text
//             style={[
//               styles.tabText,
//               activeTab === 'videos' && styles.activeTabText,
//             ]}>
//             Videos
//           </Text>

//         </Pressable>

//       </View>

//       {/* GALLERY GRID */}

//       <FlatList
//         key={activeTab}
//         data={galleryData}
//         renderItem={renderGalleryItem}
//         keyExtractor={item => item.id}
//         numColumns={2}
//         showsVerticalScrollIndicator={false}
//         columnWrapperStyle={styles.columnWrapper}
//         contentContainerStyle={styles.galleryContainer}
//       />

//       {/* IMAGE PREVIEW MODAL */}

//       <Modal
//         visible={!!selectedItem}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setSelectedItem(null)}>

//         <View style={styles.modalContainer}>

//           <Pressable
//             style={styles.closeButton}
//             onPress={() => setSelectedItem(null)}>

//             <X
//               size={moderateScale(26)}
//               color="#FFFFFF"
//             />

//           </Pressable>

//           {selectedItem && (
//             <>
//               <Image
//                 source={{uri: selectedItem.image}}
//                 style={styles.previewImage}
//                 resizeMode="contain"
//               />

//               <Text style={styles.previewTitle}>
//                 {selectedItem.title}
//               </Text>

//               {activeTab === 'videos' && (
//                 <View style={styles.videoNote}>
//                   <Play size={moderateScale(15)} color="#FFFFFF" />
//                   <Text style={styles.videoNoteText}>
//                     Video playback is not connected yet.
//                   </Text>
//                 </View>
//               )}
//             </>
//           )}

//         </View>

//       </Modal>

//     </View>
//   );
// };

// export default GalleryScreen;

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   tabContainer: {
//     flexDirection: 'row',
//     paddingHorizontal: moderateScale(16),
//     paddingTop: moderateScale(18),
//     paddingBottom: moderateScale(10),
//     gap: moderateScale(12),
//   },

//   tab: {
//     flex: 1,
//     height: moderateScale(42),
//     backgroundColor: '#F2E9E0',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: moderateScale(8),
//   },

//   activeTab: {
//     backgroundColor: '#61230F',
//   },

//   tabText: {
//     fontSize: fontSize(14),
//     color: '#61230F',
//     fontWeight: '500',
//   },

//   activeTabText: {
//     color: '#FFFFFF',
//   },

//   galleryContainer: {
//     paddingHorizontal: moderateScale(16),
//     paddingTop: moderateScale(10),
//     paddingBottom: moderateScale(25),
//   },

//   columnWrapper: {
//     justifyContent: 'space-between',
//     marginBottom: moderateScale(12),
//   },

//   imageCard: {
//     width: '48.5%',
//     height: moderateScale(163),
//     backgroundColor: '#E8DDD0',
//     overflow: 'hidden',
//   },

//   galleryImage: {
//     width: '100%',
//     height: '100%',
//   },

//   playOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.12)',
//   },

//   modalContainer: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.95)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: moderateScale(15),
//   },

//   closeButton: {
//     position: 'absolute',
//     top: moderateScale(45),
//     right: moderateScale(20),
//     zIndex: 2,
//     padding: moderateScale(10),
//   },

//   previewImage: {
//     width: '100%',
//     height: '65%',
//   },

//   previewTitle: {
//     color: '#FFFFFF',
//     fontSize: fontSize(17),
//     fontWeight: '600',
//     marginTop: moderateScale(20),
//     textAlign: 'center',
//   },

//   videoNote: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(8),
//     marginTop: moderateScale(12),
//   },

//   videoNoteText: {
//     color: '#FFFFFF',
//     fontSize: fontSize(12),
//   },
// }));
