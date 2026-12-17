
import {useEffect, useState, useCallback} from 'react';
import announcementService from '../../api/services/announcementService';

const useAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAnnouncements = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await announcementService.getAnnouncements();

      if (response.success) {
        setAnnouncements(response.data || []);
      } else {
        setAnnouncements([]);
        setError('Unable to fetch announcements');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnnouncements();
  }, [fetchAnnouncements]);

  return {
    announcements,
    loading,
    error,
    refetch: fetchAnnouncements,
  };
};

export default useAnnouncements;
