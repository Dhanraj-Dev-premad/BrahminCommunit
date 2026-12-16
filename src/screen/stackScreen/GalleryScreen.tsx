import React from 'react';

import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  StatusBar,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
} from '../../hooks/responsive';

import ScreenHeader from '../../components/common/ScreenHeader';

// ========================================
// GALLERY ALBUM DATA
// ========================================

const galleryAlbums = [
  {
    id: '1',
    title: 'Annual Meet',
    cardTitle: 'Annual Meet venue',
    coverImage:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600',
    images: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
      'https://images.unsplash.com/photo-1604608672516-5e5e7c9c1f4d?w=800',
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
    ],
  },
  {
    id: '2',
    title: 'Annual Meet Highlights',
    cardTitle: 'Annual Meet highlights',
    coverImage:
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600',
    images: [
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
    ],
  },
  {
    id: '3',
    title: 'Product Launch',
    cardTitle: 'Product launch hall',
    coverImage:
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600',
    images: [
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
    ],
  },
  {
    id: '4',
    title: 'Design Summit',
    cardTitle: 'Design summit auditorium',
    coverImage:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600',
    images: [
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
    ],
  },
  {
    id: '5',
    title: 'Cultural Activities',
    cardTitle: 'Cultural activities',
    coverImage:
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600',
    images: [
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800',
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
    ],
  },
  {
    id: '6',
    title: 'Community Gathering',
    cardTitle: 'Community gathering',
    coverImage:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600',
    images: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800',
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800',
      'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800',
    ],
  },
];

// ========================================
// GALLERY SCREEN
// ========================================

const GalleryScreen = ({navigation}) => {
  const handleAlbumPress = album => {
    navigation.navigate('GalleryAlbum', {
      album,
    });
  };

  const renderAlbumItem = ({item}) => (
    <Pressable
      style={styles.albumCard}
      onPress={() => handleAlbumPress(item)}
      android_ripple={{color: '#E8D8C8'}}>

      <Image
        source={{uri: item.coverImage}}
        style={styles.albumImage}
        resizeMode="cover"
      />

      <View style={styles.albumTitleContainer}>
        <Text
          numberOfLines={1}
          style={styles.albumTitle}>
          {item.cardTitle}
        </Text>
      </View>

    </Pressable>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#61230F"
        barStyle="light-content"
      />

      <ScreenHeader
        title="Gallery"
        navigation={navigation}
      />

      <FlatList
        data={galleryAlbums}
        renderItem={renderAlbumItem}
        keyExtractor={item => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.galleryContainer}
      />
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
  },

  albumTitleContainer: {
    minHeight: moderateScale(30),
    justifyContent: 'center',
    paddingHorizontal: moderateScale(9),
    paddingVertical: moderateScale(5),
  },

  albumTitle: {
    fontFamily: theme.typography.fontFamily.medium,
    fontSize: fontSize(11),
    color: '#61230F',
  },
}));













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
