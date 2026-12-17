
import {useEffect, useState, useCallback} from 'react';
import galleryService from '../../api/services/galleryService';

const useGallery = () => {
  const [albums, setAlbums] = useState([]);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [photos, setPhotos] = useState([]);

  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [photosLoading, setPhotosLoading] = useState(false);

  const [error, setError] = useState(null);

  const fetchAlbums = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await galleryService.getGalleryAlbums();

      if (response.success) {
        setAlbums(response.data || []);
      } else {
        setAlbums([]);
        setError('Unable to fetch gallery albums');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
      setAlbums([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAlbumDetails = useCallback(async albumId => {
    try {
      setDetailsLoading(true);
      setError(null);

      const response = await galleryService.getGalleryAlbumById(albumId);

      if (response.success) {
        setSelectedAlbum(response.data);
        setPhotos(response.data?.photos || []);
      } else {
        setSelectedAlbum(null);
        setPhotos([]);
        setError('Unable to fetch album details');
      }

      return response;
    } catch (err) {
      setSelectedAlbum(null);
      setPhotos([]);
      setError(err.message || 'Something went wrong');
      return null;
    } finally {
      setDetailsLoading(false);
    }
  }, []);

  const fetchAlbumPhotos = useCallback(async albumId => {
    try {
      setPhotosLoading(true);
      setError(null);

      const response =
        await galleryService.getGalleryPhotosByAlbumId(albumId);

      if (response.success) {
        setPhotos(response.data || []);
      } else {
        setPhotos([]);
        setError('Unable to fetch gallery photos');
      }

      return response;
    } catch (err) {
      setPhotos([]);
      setError(err.message || 'Something went wrong');
      return null;
    } finally {
      setPhotosLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAlbums();
  }, [fetchAlbums]);

  return {
    albums,
    selectedAlbum,
    photos,

    loading,
    detailsLoading,
    photosLoading,

    error,

    fetchAlbumDetails,
    fetchAlbumPhotos,
    refetch: fetchAlbums,
  };
};

export default useGallery;
