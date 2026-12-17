
export const eventData = [
  {
    id: '1',
    title: 'Community Gathering',
    description:
      'A gathering for community members to connect, share ideas and discuss community activities.',
    date: '25 December 2026',
    time: '10:00 AM',
    location: 'Jaipur, Rajasthan',
    image: null,
    status: 'upcoming',
  },
  {
    id: '2',
    title: 'Cultural Programme',
    description:
      'A cultural programme celebrating our traditions, values and heritage.',
    date: '30 December 2026',
    time: '05:00 PM',
    location: 'Jaipur, Rajasthan',
    image: null,
    status: 'upcoming',
  },
  {
    id: '3',
    title: 'Annual Community Meet',
    description:
      'Community members came together for the annual community meeting.',
    date: '10 December 2026',
    time: '11:00 AM',
    location: 'Jaipur, Rajasthan',
    image: null,
    status: 'past',
  },
];

export const getEventById = id => {
  return eventData.find(item => item.id === String(id));
};

export const getUpcomingEvents = () => {
  return eventData.filter(item => item.status === 'upcoming');
};

export const getPastEvents = () => {
  return eventData.filter(item => item.status === 'past');
};

export default eventData;
