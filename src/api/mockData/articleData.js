
export const articleData = [
  {
    id: '1',
    title: 'Importance of Community Unity',
    shortDescription:
      'Understanding the importance of unity and cooperation within our community.',
    content:
      'Community unity plays an important role in building strong relationships. When people work together, they can support each other, preserve traditions and create a better future for upcoming generations.',
    author: 'Admin',
    date: '12 December 2026',
    image: null,
    category: 'Community',
  },
  {
    id: '2',
    title: 'Preserving Our Culture and Traditions',
    shortDescription:
      'Why preserving our cultural values and traditions matters.',
    content:
      'Culture and traditions connect generations. Preserving our customs, language, values and heritage helps future generations understand their roots and identity.',
    author: 'Admin',
    date: '14 December 2026',
    image: null,
    category: 'Culture',
  },
  {
    id: '3',
    title: 'Education and Community Development',
    shortDescription:
      'How education can contribute to the growth of our community.',
    content:
      'Education creates opportunities for individuals and strengthens communities. Encouraging learning, sharing knowledge and supporting students can contribute to long-term development.',
    author: 'Admin',
    date: '16 December 2026',
    image: null,
    category: 'Education',
  },
];

export const getArticleById = id => {
  return articleData.find(item => item.id === String(id));
};

export default articleData;
