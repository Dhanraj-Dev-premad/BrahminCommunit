
export const announcementData = [
  {
    id: '1',
    title: 'Community Meeting',
    description:
      'A community meeting will be organized to discuss upcoming activities and important community matters.',
    date: '20 December 2026',
    time: '11:00 AM',
    location: 'Jaipur, Rajasthan',
    isImportant: true,
  },
  {
    id: '2',
    title: 'Member Registration',
    description:
      'Registration is open for new community members. Interested members can complete the registration process.',
    date: '22 December 2026',
    time: '10:00 AM',
    location: 'Online',
    isImportant: false,
  },
  {
    id: '3',
    title: 'Cultural Programme Update',
    description:
      'Details about the upcoming cultural programme will be shared with community members.',
    date: '25 December 2026',
    time: '05:00 PM',
    location: 'Jaipur, Rajasthan',
    isImportant: false,
  },
];

export const getAnnouncementById = id => {
  return announcementData.find(
    item => item.id === String(id),
  );
};

export default announcementData;
