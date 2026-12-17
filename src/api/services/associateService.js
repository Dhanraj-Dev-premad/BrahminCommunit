
import axiosInstance from '../axiosInstance';
import API_ENDPOINTS from '../apiEndpoints';

// Get all associates
export const getAssociates = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.ASSOCIATES.LIST,
  );

  return response.data;
};
