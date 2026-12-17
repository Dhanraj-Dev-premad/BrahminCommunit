
const API_ENDPOINTS = {
  ABOUT: {
    DATA: '/about',
  },

  VISION: {
    DATA: '/vision',
  },

  ANNOUNCEMENTS: {
    LIST: '/announcements',
    DETAILS: id => `/announcements/${id}`,
  },

  FEATURED_IMAGES: {
    LIST: '/featured-images',
  },

  EVENTS: {
    LIST: '/events',
    DETAILS: id => `/events/${id}`,
  },

  ASSOCIATES: {
    LIST: '/associates',
    DETAILS: id => `/associates/${id}`,
  },

  ARTICLES: {
    LIST: '/articles',
    DETAILS: id => `/articles/${id}`,
  },

  GALLERY: {
    ALBUMS: '/galleries',
    DETAILS: id => `/galleries/${id}`,
    PHOTOS: albumId => `/galleries/${albumId}/photos`,
  },

  CONTACT: {
  DATA: '/contact',
  ENQUIRY: '/contact-enquiry',
},

  MEMBER: {
    REGISTER: '/member',
  },
};

export default API_ENDPOINTS;
