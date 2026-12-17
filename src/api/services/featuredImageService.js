
import axiosInstance from '../axiosInstance';
import API_ENDPOINTS from '../apiEndpoints';

export const getFeaturedImages = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.FEATURED_IMAGES.LIST,
  );

  return response.data;
};
