
import axiosInstance from '../axiosInstance';
import API_ENDPOINTS from '../apiEndpoints';

// Get all announcements
export const getAnnouncements = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.ANNOUNCEMENTS.LIST,
  );

  return response.data;
};

// Get announcement details
export const getAnnouncementDetails = async id => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.ANNOUNCEMENTS.DETAILS(id),
  );

  return response.data;
};
