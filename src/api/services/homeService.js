
import homeData from '../mockData/homeData';

const getHomeData = async () => {
  // Temporary mock data
  return {
    success: true,
    data: homeData,
  };

  // Future API implementation:
  // const response = await axiosInstance.get(API_ENDPOINTS.HOME.DATA);
  // return response.data;
};

export default {
  getHomeData,
};
