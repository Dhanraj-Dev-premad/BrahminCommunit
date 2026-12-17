
import axiosInstance from '../axiosInstance';
import API_ENDPOINTS from '../apiEndpoints';

// Get contact details
export const getContact = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.CONTACT.DATA,
  );

  return response.data;
};

// Submit contact enquiry
export const submitContactEnquiry = async data => {
  const response = await axiosInstance.post(
    API_ENDPOINTS.CONTACT.ENQUIRY,
    data,
  );

  return response.data;
};
