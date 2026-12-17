
import {useEffect, useState, useCallback} from 'react';
import eventService from '../../api/services/eventService';

const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await eventService.getEvents();

      if (response.success) {
        const allEvents = response.data || [];

        setEvents(allEvents);

        setUpcomingEvents(
          allEvents.filter(item => item.status === 'upcoming'),
        );

        setPastEvents(
          allEvents.filter(item => item.status === 'past'),
        );
      } else {
        setEvents([]);
        setUpcomingEvents([]);
        setPastEvents([]);
        setError('Unable to fetch events');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  return {
    events,
    upcomingEvents,
    pastEvents,
    loading,
    error,
    refetch: fetchEvents,
  };
};

export default useEvents;
