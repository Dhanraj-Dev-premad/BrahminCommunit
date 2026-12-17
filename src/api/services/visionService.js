
import axiosInstance from '../axiosInstance';
import API_ENDPOINTS from '../apiEndpoints';

export const getVision = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.VISION.DATA,
  );

  return response.data;
};
