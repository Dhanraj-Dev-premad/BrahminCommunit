
import React, {useCallback, useEffect, useState} from 'react';

import {
  View,
  FlatList,
  Image,
  StatusBar,
  Pressable,
  ActivityIndicator,
  Text,
} from 'react-native';

import {StyleSheet} from 'react-native-unistyles';

import {moderateScale} from '../../hooks/responsive';

import ScreenHeader from '../../components/common/ScreenHeader';

import {getGalleryDetails} from '../../api/services/galleryService';

// ========================================
// GALLERY ALBUM SCREEN
// ========================================

const GalleryAlbumScreen = ({route, navigation}) => {
  const {album} = route.params;

  const [images, setImages] = useState([]);
  const [title, setTitle] = useState(album?.title || '');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchGalleryDetails = useCallback(async () => {
    try {
      setLoading(true);
      setError(false);

      const response = await getGalleryDetails(album.id);

      if (response?.status && response?.data) {
        const gallery = response.data;

        setTitle(gallery.title || album.title || '');

        const media = Array.isArray(gallery.media)
          ? gallery.media.filter(
              item => typeof item === 'string' && item.trim().length > 0,
            )
          : [];

        setImages(media);
      } else {
        setImages([]);
        setError(true);
      }
    } catch (err) {
      console.log('Gallery Details Error:', err?.response?.data || err);
      setError(true);
      setImages([]);
    } finally {
      setLoading(false);
    }
  }, [album.id, album.title]);

  useEffect(() => {
    fetchGalleryDetails();
  }, [fetchGalleryDetails]);

  const renderImageItem = ({item, index}) => (
    <Pressable
      style={styles.imageCard}
      android_ripple={{color: '#E8DDD0'}}>

      <Image
        source={{uri: item}}
        style={styles.galleryImage}
        resizeMode="cover"
        onError={() => {
          console.log('Gallery Image Failed:', item);
        }}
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
        title={title}
        navigation={navigation}
      />

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#61230F" />
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text>Unable to load gallery images.</Text>
          <Pressable onPress={fetchGalleryDetails}>
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={images}
          renderItem={renderImageItem}
          keyExtractor={(item, index) => `${album.id}-${index}`}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.galleryContainer}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No images available.
            </Text>
          }
        />
      )}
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

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  retryText: {
    color: '#61230F',
    marginTop: moderateScale(10),
    fontWeight: '600',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: moderateScale(30),
  },
}));
