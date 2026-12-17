
export const galleryData = [
  {
    id: '1',
    title: 'Community Events',
    description: 'Memories from our community events.',
    coverImage: null,
    photos: [
      {
        id: '101',
        image: null,
        caption: 'Community Gathering',
      },
      {
        id: '102',
        image: null,
        caption: 'Community Members',
      },
      {
        id: '103',
        image: null,
        caption: 'Annual Celebration',
      },
    ],
  },
  {
    id: '2',
    title: 'Cultural Programmes',
    description: 'Moments from our cultural programmes.',
    coverImage: null,
    photos: [
      {
        id: '201',
        image: null,
        caption: 'Cultural Celebration',
      },
      {
        id: '202',
        image: null,
        caption: 'Traditional Activities',
      },
    ],
  },
  {
    id: '3',
    title: 'Social Activities',
    description: 'Highlights from our social activities.',
    coverImage: null,
    photos: [
      {
        id: '301',
        image: null,
        caption: 'Social Gathering',
      },
      {
        id: '302',
        image: null,
        caption: 'Community Support',
      },
    ],
  },
];

export const getGalleryAlbumById = id => {
  return galleryData.find(album => album.id === String(id));
};

export const getGalleryPhotosByAlbumId = albumId => {
  const album = getGalleryAlbumById(albumId);
  return album ? album.photos : [];
};

export default galleryData;
