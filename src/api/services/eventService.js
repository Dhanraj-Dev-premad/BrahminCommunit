import axiosInstance from '../axiosInstance';
import API_ENDPOINTS from '../apiEndpoints';

// Get all events
export const getEvents = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.EVENTS.LIST,
  );

  return response.data;
};

// Get single event details
export const getEventDetails = async id => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.EVENTS.DETAILS(id),
  );

  return response.data;
};