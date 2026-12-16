import React from 'react';

import {
  View,
  FlatList,
  Image,
  StatusBar,
  Pressable,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
} from '../../hooks/responsive';

import ScreenHeader from '../../components/common/ScreenHeader';

// ========================================
// GALLERY ALBUM SCREEN
// ========================================

const GalleryAlbumScreen = ({route, navigation}) => {
  const {album} = route.params;

  const renderImageItem = ({item, index}) => (
    <Pressable
      style={styles.imageCard}
      android_ripple={{color: '#E8DDD0'}}>

      <Image
        source={{uri: item}}
        style={styles.galleryImage}
        resizeMode="cover"
      />

    </Pressable>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#61230F"
        barStyle="light-content"
      />

      <ScreenHeader
        title={album.title}
        navigation={navigation}
      />

      <FlatList
        data={album.images}
        renderItem={renderImageItem}
        keyExtractor={(item, index) => `${album.id}-${index}`}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.galleryContainer}
      />
    </View>
  );
};

export default GalleryAlbumScreen;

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
    paddingTop: moderateScale(18),
    paddingBottom: moderateScale(25),
  },

  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: moderateScale(10),
  },

  imageCard: {
    width: '48.5%',
    height: moderateScale(132),
    backgroundColor: '#E8DDD0',
    overflow: 'hidden',
  },

  galleryImage: {
    width: '100%',
    height: '100%',
  },
}));