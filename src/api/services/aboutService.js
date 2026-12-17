
import axiosInstance from '../axiosInstance';
import API_ENDPOINTS from '../apiEndpoints';

export const getAbout = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.ABOUT.DATA,
  );

  return response.data;
};
