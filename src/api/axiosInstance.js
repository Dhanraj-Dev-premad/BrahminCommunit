
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL =
  'https://staging.premad.in/backend/brahminCommunity/api';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  async config => {
    try {
      const selectedLanguage =
        await AsyncStorage.getItem('appLanguage');

      config.headers = config.headers || {};

      config.headers.language =
        selectedLanguage === 'hi' ? 'hindi' : 'english';

      return config;
    } catch (error) {
      return Promise.reject(error);
    }
  },
  error => Promise.reject(error),
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  response => response,
  error => {
    // Common API error handling can be added here.
    return Promise.reject(error);
  },
);

export default axiosInstance;
