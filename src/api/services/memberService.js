import axiosInstance from '../axiosInstance';
import API_ENDPOINTS from '../apiEndpoints';

// Register member
export const registerMember = async data => {
  const response = await axiosInstance.post(
    API_ENDPOINTS.MEMBER.REGISTER,
    data,
  );

  return response.data;
};