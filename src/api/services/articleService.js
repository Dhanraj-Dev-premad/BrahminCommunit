import axiosInstance from '../axiosInstance';
import API_ENDPOINTS from '../apiEndpoints';

// Get all articles
export const getArticles = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.ARTICLES.LIST,
  );

  return response.data;
};

// Get single article details
export const getArticleDetails = async id => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.ARTICLES.DETAILS(id),
  );

  return response.data;
};