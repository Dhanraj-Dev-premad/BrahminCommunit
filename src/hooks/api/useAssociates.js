
import {useEffect, useState, useCallback} from 'react';
import associateService from '../../api/services/associateService';

const useAssociates = () => {
  const [associates, setAssociates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAssociates = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await associateService.getAssociates();

      if (response.success) {
        setAssociates(response.data || []);
      } else {
        setAssociates([]);
        setError('Unable to fetch associates');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAssociates();
  }, [fetchAssociates]);

  return {
    associates,
    loading,
    error,
    refetch: fetchAssociates,
  };
};

export default useAssociates;
