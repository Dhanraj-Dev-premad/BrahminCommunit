import axiosInstance from '../axiosInstance';
import API_ENDPOINTS from '../apiEndpoints';

// Get all galleries
export const getGalleries = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.GALLERY.ALBUMS,
  );

  return response.data;
};

// Get single gallery details
export const getGalleryDetails = async id => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.GALLERY.DETAILS(id),
  );

  return response.data;
};