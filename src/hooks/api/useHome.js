
import {useCallback, useEffect, useState} from 'react';
import homeService from '../../api/services/homeService';

const useHome = () => {
  const [home, setHome] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchHomeData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await homeService.getHomeData();

      if (response.success) {
        setHome(response.data);
      } else {
        setHome(null);
        setError('Unable to fetch home data');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHomeData();
  }, [fetchHomeData]);

  return {
    home,
    loading,
    error,
    refetch: fetchHomeData,
  };
};

export default useHome;
