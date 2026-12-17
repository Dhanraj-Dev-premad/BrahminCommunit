
export const associateData = [
  {
    id: '1',
    name: 'Rajesh Sharma',
    designation: 'President',
    mobile: '9876543210',
    email: 'rajesh@example.com',
    address: 'Jaipur, Rajasthan',
    image: null,
    description:
      'Working towards community development and unity.',
  },
  {
    id: '2',
    name: 'Amit Joshi',
    designation: 'Vice President',
    mobile: '9876543211',
    email: 'amit@example.com',
    address: 'Jaipur, Rajasthan',
    image: null,
    description:
      'Supporting community initiatives and social activities.',
  },
  {
    id: '3',
    name: 'Suresh Sharma',
    designation: 'Secretary',
    mobile: '9876543212',
    email: 'suresh@example.com',
    address: 'Jaipur, Rajasthan',
    image: null,
    description:
      'Managing community coordination and communication.',
  },
];

export const getAssociateById = id => {
  return associateData.find(item => item.id === String(id));
};

export default associateData;
