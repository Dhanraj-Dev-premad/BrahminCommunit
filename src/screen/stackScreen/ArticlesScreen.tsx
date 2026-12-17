
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  Image,
  Modal,
  ActivityIndicator,
} from 'react-native';

import {useTranslation} from 'react-i18next';

import {
  Search,
  Filter,
  ChevronRight,
  CalendarDays,
  X,
  Check,
} from 'lucide-react-native';

import {StyleSheet} from 'react-native-unistyles';

import {
  moderateScale,
  fontSize,
} from '../../hooks/responsive';

import useAppFonts from '../../hooks/useAppFonts';

import ScreenHeader from '../../components/common/ScreenHeader';

import {getArticles} from '../../api/services/articleService';

// Categories
const CATEGORIES = [
  'All',
  'Culture',
  'Education',
  'Community',
];

const categoryTranslationKeys = {
  All: 'articles.categories.all',
  Culture: 'articles.categories.culture',
  Education: 'articles.categories.education',
  Community: 'articles.categories.community',
};

// Extract API list
const extractList = response => {
  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  if (Array.isArray(response?.data?.data)) {
    return response.data.data;
  }

  return [];
};

// Format API date
const formatDate = date => {
  if (!date) {
    return '';
  }

  const datePart = String(date).split('T')[0];
  const parts = datePart.split('-');

  if (parts.length !== 3) {
    return datePart;
  }

  const [year, month, day] = parts;

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr',
    'May', 'Jun', 'Jul', 'Aug',
    'Sep', 'Oct', 'Nov', 'Dec',
  ];

  return `${day} ${months[Number(month) - 1] || ''} ${year}`;
};

const ArticlesScreen = ({navigation}) => {
  const {t} = useTranslation();
  const fonts = useAppFonts();

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filterVisible, setFilterVisible] = useState(false);

  const [imageErrors, setImageErrors] = useState({});

  // Fetch Articles API
  const fetchArticles = useCallback(async () => {
    
    try {
      setLoading(true);
      setError(false);

      const response = await getArticles();

      const apiArticles = extractList(response);
      console.log(
  'ARTICLES API RESPONSE:',
  JSON.stringify(response, null, 2),
);

      const formattedArticles = apiArticles.map(item => ({
        ...item,

        id: String(item.id),

        title: item.title || '',

        date: formatDate(item.created_at),

        category:
          item.category ||
          item.category_name ||
          '',

        description:
          item.short_content ||
          item.description ||
          '',

        image: item.image || null,

      }));

      setArticles(formattedArticles);
      setImageErrors({});
    } catch (err) {
      console.log(
        'Articles API Error:',
        err?.response?.data || err.message,
      );

      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  // Search and category filter
  const filteredArticles = useMemo(() => {
    return articles.filter(article => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        article.title.toLowerCase().includes(searchText) ||
        article.description.toLowerCase().includes(searchText);

      // API category field is optional.
      const matchesCategory =
        selectedCategory === 'All' ||
        !article.category ||
        article.category.toLowerCase() ===
          selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [articles, search, selectedCategory]);

  // Open Article Details
  const openArticle = article => {
    navigation.navigate('ArticleDetails', {
      article,
    });
  };

  // Image error handling
  const handleImageError = id => {
    setImageErrors(previous => ({
      ...previous,
      [id]: true,
    }));
  };

  // Render Article
  const renderArticle = ({item}) => {
    const hasImage = item.image && !imageErrors[item.id];

    return (
      <Pressable
        style={styles.articleCard}
        onPress={() => openArticle(item)}>

        {hasImage ? (
          <Image
            source={{uri: item.image}}
            style={styles.articleImage}
            resizeMode="cover"
            onError={() => handleImageError(item.id)}
          />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.imagePlaceholderText}>
              {t('articles.title')}
            </Text>
          </View>
        )}

        <View style={styles.articleInfo}>
          <Text
            style={[
              styles.articleTitle,
              {fontFamily: fonts.bold},
            ]}
            numberOfLines={3}>
            {item.title}
          </Text>

          <View style={styles.dateRow}>
            <CalendarDays
              size={moderateScale(14)}
              color="#A45B25"
            />

            <Text
              style={[
                styles.articleDate,
                {fontFamily: fonts.regular},
              ]}>
              {item.date}
            </Text>
          </View>
        </View>

        <ChevronRight
          size={moderateScale(20)}
          color="#888888"
        />
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>

      <ScreenHeader
        title={t('articles.title')}
        navigation={navigation}
      />

      {/* SEARCH AND FILTER */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Search
            size={moderateScale(19)}
            color="#888888"
          />

          <TextInput
            style={[
              styles.searchInput,
              {fontFamily: fonts.regular},
            ]}
            placeholder={t('articles.searchPlaceholder')}
            placeholderTextColor="#888888"
            value={search}
            onChangeText={setSearch}
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <X
                size={moderateScale(17)}
                color="#888888"
              />
            </Pressable>
          )}
        </View>

        <Pressable
          style={[
            styles.filterButton,
            selectedCategory !== 'All' &&
              styles.activeFilterButton,
          ]}
          onPress={() => setFilterVisible(true)}>

          <Filter
            size={moderateScale(19)}
            color="#FFFFFF"
          />
        </Pressable>
      </View>

      {/* SELECTED CATEGORY */}
      {selectedCategory !== 'All' && (
        <View style={styles.categoryRow}>
          <Text
            style={[
              styles.categoryText,
              {fontFamily: fonts.regular},
            ]}>
            {t('articles.categoryLabel')}:{' '}
            {t(categoryTranslationKeys[selectedCategory])}
          </Text>

          <Pressable
            onPress={() => setSelectedCategory('All')}>
            <Text
              style={[
                styles.clearText,
                {fontFamily: fonts.semiBold},
              ]}>
              {t('common.clear')}
            </Text>
          </Pressable>
        </View>
      )}

      {/* ARTICLE LIST */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator
            size="large"
            color="#61230F"
          />
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text
            style={[
              styles.emptyTitle,
              {fontFamily: fonts.bold},
            ]}>
            {t('common.error')}
          </Text>

          <Pressable
            style={styles.retryButton}
            onPress={fetchArticles}>
            <Text
              style={[
                styles.retryText,
                {fontFamily: fonts.semiBold},
              ]}>
              {t('common.retry')}
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filteredArticles}
          renderItem={renderArticle}
          keyExtractor={item => String(item.id)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Search
                size={moderateScale(35)}
                color="#B5A69B"
              />

              <Text
                style={[
                  styles.emptyTitle,
                  {fontFamily: fonts.bold},
                ]}>
                {t('articles.emptyTitle')}
              </Text>

              <Text
                style={[
                  styles.emptyDescription,
                  {fontFamily: fonts.regular},
                ]}>
                {t('articles.emptyDescription')}
              </Text>
            </View>
          }
        />
      )}

      {/* CATEGORY FILTER MODAL */}
      <Modal
        visible={filterVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFilterVisible(false)}>

        <Pressable
          style={styles.modalOverlay}
          onPress={() => setFilterVisible(false)}>

          <Pressable
            style={styles.filterModal}
            onPress={() => {}}>

            <View style={styles.modalHeader}>
              <Text
                style={[
                  styles.modalTitle,
                  {fontFamily: fonts.bold},
                ]}>
                {t('articles.filterTitle')}
              </Text>

              <Pressable
                onPress={() => setFilterVisible(false)}>
                <X
                  size={moderateScale(22)}
                  color="#61230F"
                />
              </Pressable>
            </View>

            {CATEGORIES.map(category => {
              const selected =
                selectedCategory === category;

              return (
                <Pressable
                  key={category}
                  style={styles.categoryOption}
                  onPress={() => {
                    setSelectedCategory(category);
                    setFilterVisible(false);
                  }}>

                  <Text
                    style={[
                      styles.categoryOptionText,
                      {fontFamily: fonts.regular},
                    ]}>
                    {t(categoryTranslationKeys[category])}
                  </Text>

                  {selected && (
                    <Check
                      size={moderateScale(19)}
                      color="#700F18"
                    />
                  )}
                </Pressable>
              );
            })}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

export default ArticlesScreen;

// STYLES
const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(15),
    paddingTop: moderateScale(15),
    paddingBottom: moderateScale(5),
    gap: moderateScale(10),
  },

  searchContainer: {
    flex: 1,
    height: moderateScale(42),
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5DED6',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(11),
    gap: moderateScale(9),
  },

  searchInput: {
    fontFamily: theme.typography.fontFamily.regular,
    flex: 1,
    height: '100%',
    fontSize: fontSize(13),
    color: theme.colors.text,
  },

  filterButton: {
    width: moderateScale(39),
    height: moderateScale(42),
    backgroundColor: '#61230F',
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeFilterButton: {
    backgroundColor: '#700F18',
  },

  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(17),
    paddingVertical: moderateScale(8),
  },

  categoryText: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(12),
    color: '#61230F',
  },

  clearText: {
    fontFamily: theme.typography.fontFamily.semiBold,
    fontSize: fontSize(12),
    color: '#700F18',
  },

  listContent: {
    paddingHorizontal: moderateScale(15),
    paddingTop: moderateScale(14),
    paddingBottom: moderateScale(25),
  },

  articleCard: {
    minHeight: moderateScale(102),
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE3DC',
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(11),
    marginBottom: moderateScale(12),
    gap: moderateScale(11),
  },

  articleImage: {
    width: moderateScale(92),
    height: moderateScale(78),
    borderRadius: moderateScale(12),
    backgroundColor: '#E8DDD0',
  },

  imagePlaceholder: {
    width: moderateScale(92),
    height: moderateScale(78),
    borderRadius: moderateScale(12),
    backgroundColor: '#E8DDD0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: moderateScale(5),
  },

  imagePlaceholderText: {
    fontSize: fontSize(10),
    color: '#806F64',
    textAlign: 'center',
  },

  articleInfo: {
    flex: 1,
    justifyContent: 'center',
  },

  articleTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(14),
    lineHeight: moderateScale(19),
    color: '#38251E',
    marginBottom: moderateScale(9),
  },

  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(5),
  },

  articleDate: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(11),
    color: '#806F64',
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(70),
  },

  emptyTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(16),
    color: '#61230F',
    marginTop: moderateScale(12),
    textAlign: 'center',
  },

  emptyDescription: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(12),
    color: '#888888',
    marginTop: moderateScale(5),
    textAlign: 'center',
  },

  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: moderateScale(20),
  },

  retryButton: {
    backgroundColor: '#61230F',
    paddingHorizontal: moderateScale(22),
    paddingVertical: moderateScale(10),
    marginTop: moderateScale(15),
    borderRadius: moderateScale(5),
  },

  retryText: {
    color: '#FFFFFF',
    fontSize: fontSize(13),
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    paddingHorizontal: moderateScale(25),
  },

  filterModal: {
    backgroundColor: '#FFFFFF',
    padding: moderateScale(17),
    borderRadius: moderateScale(8),
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: moderateScale(12),
  },

  modalTitle: {
    fontFamily: theme.typography.fontFamily.bold,
    fontSize: fontSize(17),
    color: '#61230F',
  },

  categoryOption: {
    minHeight: moderateScale(45),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EFE9E3',
  },

  categoryOptionText: {
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(14),
    color: '#38251E',
  },
}));













// import React, {useMemo, useState} from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   FlatList,
//   Image,
//   Modal,
// } from 'react-native';

// import {useTranslation} from 'react-i18next';

// import {
//   Search,
//   Filter,
//   ChevronRight,
//   CalendarDays,
//   X,
//   Check,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import useAppFonts from '../../hooks/useAppFonts';

// import ScreenHeader from '../../components/common/ScreenHeader';

// // Demo article data - unchanged
// export const ARTICLES_DATA = [
//   {
//     id: '1',
//     title: 'The Legacy of Brahmin Traditions',
//     date: '12 Dec 2026',
//     category: 'Culture',
//     image: 'YOUR_LOCAL_ARTICLE_IMAGE',
//     description:
//       'Brahmin traditions have been passed down through study, storytelling and everyday rituals. They take different forms across regions and families, reflecting the languages and customs of each community.',
//     sections: [
//       {
//         title: 'How traditions are passed on',
//         paragraphs: [
//           'Reciting verses together, hearing the stories behind festivals and watching elders prepare for ceremonies are some of the ways younger generations learn these practices.',
//           'Families also find new ways to share what they know, from explaining a ritual in a language children use at home to recording stories that relatives can revisit from afar.',
//         ],
//       },
//     ],
//   },
//   {
//     id: '2',
//     title: 'Importance of Vedic Knowledge in Modern Life',
//     date: '05 Dec 2026',
//     category: 'Education',
//     image:
//       'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800',
//     description:
//       'Understanding the relevance of traditional knowledge and its connection with modern education.',
//     content: [
//       'Vedic knowledge represents an important part of the intellectual and cultural heritage of India.',
//       'Its study encourages curiosity, reflection, discipline and a deeper understanding of philosophical ideas.',
//       'Modern education and traditional knowledge can complement each other through research, discussion and learning.',
//       'Encouraging younger generations to explore this knowledge can strengthen cultural awareness and lifelong learning.',
//     ],
//   },
//   {
//     id: '3',
//     title: 'Role of the Brahmin Community in Social Welfare',
//     date: '28 Nov 2026',
//     category: 'Community',
//     image:
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
//     description:
//       'How community participation, education and social initiatives can contribute to society.',
//     content: [
//       'Social welfare is an important responsibility of every community. Collective participation can create meaningful positive change.',
//       'Educational support, volunteer initiatives and assistance to families in need are some ways communities can contribute.',
//       'By encouraging cooperation and participation, community members can create opportunities for people from different backgrounds.',
//       'A strong community is built through shared responsibility, mutual respect and meaningful contributions to society.',
//     ],
//   },
// ];

// // Original category values - unchanged
// const CATEGORIES = [
//   'All',
//   'Culture',
//   'Education',
//   'Community',
// ];

// // Translation keys for category labels
// const categoryTranslationKeys = {
//   All: 'articles.categories.all',
//   Culture: 'articles.categories.culture',
//   Education: 'articles.categories.education',
//   Community: 'articles.categories.community',
// };

// const ArticlesScreen = ({navigation}) => {
//   const {t} = useTranslation();
//   const fonts = useAppFonts();

//   const [search, setSearch] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const [filterVisible, setFilterVisible] = useState(false);

//   const filteredArticles = useMemo(() => {
//     return ARTICLES_DATA.filter(article => {
//       const matchesSearch =
//         article.title.toLowerCase().includes(search.toLowerCase()) ||
//         article.description.toLowerCase().includes(search.toLowerCase());

//       const matchesCategory =
//         selectedCategory === 'All' ||
//         article.category === selectedCategory;

//       return matchesSearch && matchesCategory;
//     });
//   }, [search, selectedCategory]);

//   const openArticle = article => {
//     navigation.navigate('ArticleDetails', {
//       article,
//     });
//   };

//   const renderArticle = ({item}) => (
//     <Pressable
//       style={styles.articleCard}
//       onPress={() => openArticle(item)}>

//       <Image
//         source={{uri: item.image}}
//         style={styles.articleImage}
//         resizeMode="cover"
//       />

//       <View style={styles.articleInfo}>
//         <Text
//           style={[
//             styles.articleTitle,
//             {fontFamily: fonts.bold},
//           ]}
//           numberOfLines={3}>
//           {item.title}
//         </Text>

//         <View style={styles.dateRow}>
//           <CalendarDays
//             size={moderateScale(14)}
//             color="#A45B25"
//           />

//           <Text
//             style={[
//               styles.articleDate,
//               {fontFamily: fonts.regular},
//             ]}>
//             {item.date}
//           </Text>
//         </View>
//       </View>

//       <ChevronRight
//         size={moderateScale(20)}
//         color="#888888"
//       />
//     </Pressable>
//   );

//   return (
//     <View style={styles.container}>

//       <ScreenHeader
//         title={t('articles.title')}
//         navigation={navigation}
//       />

//       {/* SEARCH AND FILTER */}
//       <View style={styles.searchSection}>
//         <View style={styles.searchContainer}>
//           <Search
//             size={moderateScale(19)}
//             color="#888888"
//           />

//           <TextInput
//             style={[
//               styles.searchInput,
//               {fontFamily: fonts.regular},
//             ]}
//             placeholder={t('articles.searchPlaceholder')}
//             placeholderTextColor="#888888"
//             value={search}
//             onChangeText={setSearch}
//           />

//           {search.length > 0 && (
//             <Pressable onPress={() => setSearch('')}>
//               <X
//                 size={moderateScale(17)}
//                 color="#888888"
//               />
//             </Pressable>
//           )}
//         </View>

//         <Pressable
//           style={[
//             styles.filterButton,
//             selectedCategory !== 'All' &&
//               styles.activeFilterButton,
//           ]}
//           onPress={() => setFilterVisible(true)}>

//           <Filter
//             size={moderateScale(19)}
//             color="#FFFFFF"
//           />
//         </Pressable>
//       </View>

//       {/* SELECTED CATEGORY */}
//       {selectedCategory !== 'All' && (
//         <View style={styles.categoryRow}>
//           <Text
//             style={[
//               styles.categoryText,
//               {fontFamily: fonts.regular},
//             ]}>
//             {t('articles.categoryLabel')}: {t(categoryTranslationKeys[selectedCategory])}
//           </Text>

//           <Pressable
//             onPress={() => setSelectedCategory('All')}>
//             <Text
//               style={[
//                 styles.clearText,
//                 {fontFamily: fonts.semiBold},
//               ]}>
//               {t('common.clear')}
//             </Text>
//           </Pressable>
//         </View>
//       )}

//       {/* ARTICLE LIST */}
//       <FlatList
//         data={filteredArticles}
//         renderItem={renderArticle}
//         keyExtractor={item => item.id}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//         ListEmptyComponent={
//           <View style={styles.emptyContainer}>
//             <Search
//               size={moderateScale(35)}
//               color="#B5A69B"
//             />

//             <Text
//               style={[
//                 styles.emptyTitle,
//                 {fontFamily: fonts.bold},
//               ]}>
//               {t('articles.emptyTitle')}
//             </Text>

//             <Text
//               style={[
//                 styles.emptyDescription,
//                 {fontFamily: fonts.regular},
//               ]}>
//               {t('articles.emptyDescription')}
//             </Text>
//           </View>
//         }
//       />

//       {/* CATEGORY FILTER MODAL */}
//       <Modal
//         visible={filterVisible}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setFilterVisible(false)}>

//         <Pressable
//           style={styles.modalOverlay}
//           onPress={() => setFilterVisible(false)}>

//           <Pressable
//             style={styles.filterModal}
//             onPress={() => {}}>

//             <View style={styles.modalHeader}>
//               <Text
//                 style={[
//                   styles.modalTitle,
//                   {fontFamily: fonts.bold},
//                 ]}>
//                 {t('articles.filterTitle')}
//               </Text>

//               <Pressable
//                 onPress={() => setFilterVisible(false)}>
//                 <X
//                   size={moderateScale(22)}
//                   color="#61230F"
//                 />
//               </Pressable>
//             </View>

//             {CATEGORIES.map(category => {
//               const selected =
//                 selectedCategory === category;

//               return (
//                 <Pressable
//                   key={category}
//                   style={styles.categoryOption}
//                   onPress={() => {
//                     setSelectedCategory(category);
//                     setFilterVisible(false);
//                   }}>

//                   <Text
//                     style={[
//                       styles.categoryOptionText,
//                       {fontFamily: fonts.regular},
//                     ]}>
//                     {t(categoryTranslationKeys[category])}
//                   </Text>

//                   {selected && (
//                     <Check
//                       size={moderateScale(19)}
//                       color="#700F18"
//                     />
//                   )}
//                 </Pressable>
//               );
//             })}
//           </Pressable>
//         </Pressable>
//       </Modal>
//     </View>
//   );
// };

// export default ArticlesScreen;

// // STYLES
// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   searchSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(15),
//     paddingTop: moderateScale(15),
//     paddingBottom: moderateScale(5),
//     gap: moderateScale(10),
//   },

//   searchContainer: {
//     flex: 1,
//     height: moderateScale(42),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#E5DED6',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(11),
//     gap: moderateScale(9),
//   },

//   searchInput: {
//     fontFamily: theme.typography.fontFamily.regular,
//     flex: 1,
//     height: '100%',
//     fontSize: fontSize(13),
//     color: theme.colors.text,
//   },

//   filterButton: {
//     width: moderateScale(39),
//     height: moderateScale(42),
//     backgroundColor: '#61230F',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   activeFilterButton: {
//     backgroundColor: '#700F18',
//   },

//   categoryRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: moderateScale(17),
//     paddingVertical: moderateScale(8),
//   },

//   categoryText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     color: '#61230F',
//   },

//   clearText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     fontSize: fontSize(12),
//     color: '#700F18',
//   },

//   listContent: {
//     paddingHorizontal: moderateScale(15),
//     paddingTop: moderateScale(14),
//     paddingBottom: moderateScale(25),
//   },

//   articleCard: {
//     minHeight: moderateScale(102),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#EAE3DC',
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: moderateScale(11),
//     marginBottom: moderateScale(12),
//     gap: moderateScale(11),
//   },

//   articleImage: {
//     width: moderateScale(92),
//     height: moderateScale(78),
//     borderRadius: moderateScale(12),
//     backgroundColor: '#E8DDD0',
//   },

//   articleInfo: {
//     flex: 1,
//     justifyContent: 'center',
//   },

//   articleTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(19),
//     color: '#38251E',
//     marginBottom: moderateScale(9),
//   },

//   dateRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(5),
//   },

//   articleDate: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(11),
//     color: '#806F64',
//   },

//   emptyContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: moderateScale(70),
//   },

//   emptyTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(16),
//     color: '#61230F',
//     marginTop: moderateScale(12),
//   },

//   emptyDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     color: '#888888',
//     marginTop: moderateScale(5),
//   },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'center',
//     paddingHorizontal: moderateScale(25),
//   },

//   filterModal: {
//     backgroundColor: '#FFFFFF',
//     padding: moderateScale(17),
//     borderRadius: moderateScale(8),
//   },

//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: moderateScale(12),
//   },

//   modalTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(17),
//     color: '#61230F',
//   },

//   categoryOption: {
//     minHeight: moderateScale(45),
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#EFE9E3',
//   },

//   categoryOptionText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     color: '#38251E',
//   },
// }));




















// import React, {useMemo, useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   FlatList,
//   Image,
//   Modal,
// } from 'react-native';

// import {
//   Search,
//   Filter,
//   ChevronRight,
//   CalendarDays,
//   X,
//   Check,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import ScreenHeader from '../../components/common/ScreenHeader';

// // Demo article data
// export const ARTICLES_DATA = [
//   {
//     id: '1',
//     title: 'The Legacy of Brahmin Traditions',
//     date: '12 Dec 2026',
//     category: 'Culture',
//     image: 'YOUR_LOCAL_ARTICLE_IMAGE',
//     description:
//       'Brahmin traditions have been passed down through study, storytelling and everyday rituals. They take different forms across regions and families, reflecting the languages and customs of each community.',
//     sections: [
//       {
//         title: 'How traditions are passed on',
//         paragraphs: [
//           'Reciting verses together, hearing the stories behind festivals and watching elders prepare for ceremonies are some of the ways younger generations learn these practices.',
//           'Families also find new ways to share what they know, from explaining a ritual in a language children use at home to recording stories that relatives can revisit from afar.',
//         ],
//       },
//     ],
//   },
//   {
//     id: '2',
//     title: 'Importance of Vedic Knowledge in Modern Life',
//     date: '05 Dec 2026',
//     category: 'Education',
//     image:
//       'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800',
//     description:
//       'Understanding the relevance of traditional knowledge and its connection with modern education.',
//     content: [
//       'Vedic knowledge represents an important part of the intellectual and cultural heritage of India.',
//       'Its study encourages curiosity, reflection, discipline and a deeper understanding of philosophical ideas.',
//       'Modern education and traditional knowledge can complement each other through research, discussion and learning.',
//       'Encouraging younger generations to explore this knowledge can strengthen cultural awareness and lifelong learning.',
//     ],
//   },
//   {
//     id: '3',
//     title: 'Role of the Brahmin Community in Social Welfare',
//     date: '28 Nov 2026',
//     category: 'Community',
//     image:
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
//     description:
//       'How community participation, education and social initiatives can contribute to society.',
//     content: [
//       'Social welfare is an important responsibility of every community. Collective participation can create meaningful positive change.',
//       'Educational support, volunteer initiatives and assistance to families in need are some ways communities can contribute.',
//       'By encouraging cooperation and participation, community members can create opportunities for people from different backgrounds.',
//       'A strong community is built through shared responsibility, mutual respect and meaningful contributions to society.',
//     ],
//   },
// ];

// const CATEGORIES = [
//   'All',
//   'Culture',
//   'Education',
//   'Community',
// ];

// const ArticlesScreen = ({navigation}) => {
//   const [search, setSearch] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const [filterVisible, setFilterVisible] = useState(false);

//   const filteredArticles = useMemo(() => {
//     return ARTICLES_DATA.filter(article => {
//       const matchesSearch =
//         article.title.toLowerCase().includes(search.toLowerCase()) ||
//         article.description.toLowerCase().includes(search.toLowerCase());

//       const matchesCategory =
//         selectedCategory === 'All' ||
//         article.category === selectedCategory;

//       return matchesSearch && matchesCategory;
//     });
//   }, [search, selectedCategory]);

//   const openArticle = article => {
//     navigation.navigate('ArticleDetails', {
//       article,
//     });
//   };

//   const renderArticle = ({item}) => (
//     <Pressable
//       style={styles.articleCard}
//       onPress={() => openArticle(item)}>

//       <Image
//         source={{uri: item.image}}
//         style={styles.articleImage}
//         resizeMode="cover"
//       />

//       <View style={styles.articleInfo}>
//         <Text
//           style={styles.articleTitle}
//           numberOfLines={3}>
//           {item.title}
//         </Text>

//         <View style={styles.dateRow}>
//           <CalendarDays
//             size={moderateScale(14)}
//             color="#A45B25"
//           />

//           <Text style={styles.articleDate}>
//             {item.date}
//           </Text>
//         </View>
//       </View>

//       <ChevronRight
//         size={moderateScale(20)}
//         color="#888888"
//       />
//     </Pressable>
//   );

//   return (
//     <View style={styles.container}>

//       <ScreenHeader
//         title="Articles"
//         navigation={navigation}
//       />

//       {/* SEARCH AND FILTER */}
//       <View style={styles.searchSection}>
//         <View style={styles.searchContainer}>
//           <Search
//             size={moderateScale(19)}
//             color="#888888"
//           />

//           <TextInput
//             style={styles.searchInput}
//             placeholder="Search articles..."
//             placeholderTextColor="#888888"
//             value={search}
//             onChangeText={setSearch}
//           />

//           {search.length > 0 && (
//             <Pressable onPress={() => setSearch('')}>
//               <X
//                 size={moderateScale(17)}
//                 color="#888888"
//               />
//             </Pressable>
//           )}
//         </View>

//         <Pressable
//           style={[
//             styles.filterButton,
//             selectedCategory !== 'All' &&
//               styles.activeFilterButton,
//           ]}
//           onPress={() => setFilterVisible(true)}>

//           <Filter
//             size={moderateScale(19)}
//             color="#FFFFFF"
//           />
//         </Pressable>
//       </View>

//       {/* SELECTED CATEGORY */}
//       {selectedCategory !== 'All' && (
//         <View style={styles.categoryRow}>
//           <Text style={styles.categoryText}>
//             Category: {selectedCategory}
//           </Text>

//           <Pressable
//             onPress={() => setSelectedCategory('All')}>
//             <Text style={styles.clearText}>Clear</Text>
//           </Pressable>
//         </View>
//       )}

//       {/* ARTICLE LIST */}
//       <FlatList
//         data={filteredArticles}
//         renderItem={renderArticle}
//         keyExtractor={item => item.id}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//         ListEmptyComponent={
//           <View style={styles.emptyContainer}>
//             <Search
//               size={moderateScale(35)}
//               color="#B5A69B"
//             />

//             <Text style={styles.emptyTitle}>
//               No articles found
//             </Text>

//             <Text style={styles.emptyDescription}>
//               Try searching with another keyword.
//             </Text>
//           </View>
//         }
//       />

//       {/* CATEGORY FILTER MODAL */}
//       <Modal
//         visible={filterVisible}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setFilterVisible(false)}>

//         <Pressable
//           style={styles.modalOverlay}
//           onPress={() => setFilterVisible(false)}>

//           <Pressable
//             style={styles.filterModal}
//             onPress={() => {}}>

//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>
//                 Filter Articles
//               </Text>

//               <Pressable
//                 onPress={() => setFilterVisible(false)}>
//                 <X
//                   size={moderateScale(22)}
//                   color="#61230F"
//                 />
//               </Pressable>
//             </View>

//             {CATEGORIES.map(category => {
//               const selected =
//                 selectedCategory === category;

//               return (
//                 <Pressable
//                   key={category}
//                   style={styles.categoryOption}
//                   onPress={() => {
//                     setSelectedCategory(category);
//                     setFilterVisible(false);
//                   }}>

//                   <Text style={styles.categoryOptionText}>
//                     {category}
//                   </Text>

//                   {selected && (
//                     <Check
//                       size={moderateScale(19)}
//                       color="#700F18"
//                     />
//                   )}
//                 </Pressable>
//               );
//             })}
//           </Pressable>
//         </Pressable>
//       </Modal>
//     </View>
//   );
// };

// export default ArticlesScreen;

// // STYLES
// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   searchSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(15),
//     paddingTop: moderateScale(15),
//     paddingBottom: moderateScale(5),
//     gap: moderateScale(10),
//   },

//   searchContainer: {
//     flex: 1,
//     height: moderateScale(42),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#E5DED6',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(11),
//     gap: moderateScale(9),
//   },

//   searchInput: {
//     fontFamily: theme.typography.fontFamily.regular,
//     flex: 1,
//     height: '100%',
//     fontSize: fontSize(13),
//     color: theme.colors.text,
//   },

//   filterButton: {
//     width: moderateScale(39),
//     height: moderateScale(42),
//     backgroundColor: '#61230F',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   activeFilterButton: {
//     backgroundColor: '#700F18',
//   },

//   categoryRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: moderateScale(17),
//     paddingVertical: moderateScale(8),
//   },

//   categoryText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     color: '#61230F',
//   },

//   clearText: {
//     fontFamily: theme.typography.fontFamily.semiBold,
//     fontSize: fontSize(12),
//     color: '#700F18',
//   },

//   listContent: {
//     paddingHorizontal: moderateScale(15),
//     paddingTop: moderateScale(14),
//     paddingBottom: moderateScale(25),
//   },

//   articleCard: {
//     minHeight: moderateScale(102),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#EAE3DC',
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: moderateScale(11),
//     marginBottom: moderateScale(12),
//     gap: moderateScale(11),
//   },

//   articleImage: {
//     width: moderateScale(92),
//     height: moderateScale(78),
//     borderRadius: moderateScale(12),
//     backgroundColor: '#E8DDD0',
//   },

//   articleInfo: {
//     flex: 1,
//     justifyContent: 'center',
//   },

//   articleTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(19),
//     color: '#38251E',
//     marginBottom: moderateScale(9),
//   },

//   dateRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(5),
//   },

//   articleDate: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(11),
//     color: '#806F64',
//   },

//   emptyContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: moderateScale(70),
//   },

//   emptyTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(16),
//     color: '#61230F',
//     marginTop: moderateScale(12),
//   },

//   emptyDescription: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(12),
//     color: '#888888',
//     marginTop: moderateScale(5),
//   },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'center',
//     paddingHorizontal: moderateScale(25),
//   },

//   filterModal: {
//     backgroundColor: '#FFFFFF',
//     padding: moderateScale(17),
//     borderRadius: moderateScale(8),
//   },

//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: moderateScale(12),
//   },

//   modalTitle: {
//     fontFamily: theme.typography.fontFamily.bold,
//     fontSize: fontSize(17),
//     color: '#61230F',
//   },

//   categoryOption: {
//     minHeight: moderateScale(45),
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#EFE9E3',
//   },

//   categoryOptionText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(14),
//     color: '#38251E',
//   },
// }));










// import React, {useMemo, useState} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   FlatList,
//   Image,
//   Modal,
// } from 'react-native';

// import {
//   Search,
//   Filter,
//   ChevronRight,
//   CalendarDays,
//   X,
//   Check,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import {
//   moderateScale,
//   fontSize,
// } from '../../hooks/responsive';

// import ScreenHeader from '../../components/common/ScreenHeader';

// // Demo article data
// export const ARTICLES_DATA = [
 
// {
//   id: '1',
//   title: 'The Legacy of Brahmin Traditions',
//   date: '12 Dec 2026',
//   category: 'Culture',

//   image: 'YOUR_LOCAL_ARTICLE_IMAGE',

//   description:
//     'Brahmin traditions have been passed down through study, storytelling and everyday rituals. They take different forms across regions and families, reflecting the languages and customs of each community.',

//   sections: [
//     {
//       title: 'How traditions are passed on',
//       paragraphs: [
//         'Reciting verses together, hearing the stories behind festivals and watching elders prepare for ceremonies are some of the ways younger generations learn these practices.',

//         'Families also find new ways to share what they know, from explaining a ritual in a language children use at home to recording stories that relatives can revisit from afar.',
//       ],
//     },
//   ],
// }
// ,
//   {
//     id: '2',
//     title: 'Importance of Vedic Knowledge in Modern Life',
//     date: '05 Dec 2026',
//     category: 'Education',
//     image:
//       'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800',
//     description:
//       'Understanding the relevance of traditional knowledge and its connection with modern education.',
//     content: [
//       'Vedic knowledge represents an important part of the intellectual and cultural heritage of India.',
//       'Its study encourages curiosity, reflection, discipline and a deeper understanding of philosophical ideas.',
//       'Modern education and traditional knowledge can complement each other through research, discussion and learning.',
//       'Encouraging younger generations to explore this knowledge can strengthen cultural awareness and lifelong learning.',
//     ],
//   },
//   {
//     id: '3',
//     title: 'Role of the Brahmin Community in Social Welfare',
//     date: '28 Nov 2026',
//     category: 'Community',
//     image:
//       'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800',
//     description:
//       'How community participation, education and social initiatives can contribute to society.',
//     content: [
//       'Social welfare is an important responsibility of every community. Collective participation can create meaningful positive change.',
//       'Educational support, volunteer initiatives and assistance to families in need are some ways communities can contribute.',
//       'By encouraging cooperation and participation, community members can create opportunities for people from different backgrounds.',
//       'A strong community is built through shared responsibility, mutual respect and meaningful contributions to society.',
//     ],
//   },
// ];

// const CATEGORIES = [
//   'All',
//   'Culture',
//   'Education',
//   'Community',
// ];

// const ArticlesScreen = ({navigation}) => {
//   const [search, setSearch] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const [filterVisible, setFilterVisible] = useState(false);

//   const filteredArticles = useMemo(() => {
//     return ARTICLES_DATA.filter(article => {
//       const matchesSearch =
//         article.title.toLowerCase().includes(search.toLowerCase()) ||
//         article.description.toLowerCase().includes(search.toLowerCase());

//       const matchesCategory =
//         selectedCategory === 'All' ||
//         article.category === selectedCategory;

//       return matchesSearch && matchesCategory;
//     });
//   }, [search, selectedCategory]);

//   const openArticle = article => {
//     navigation.navigate('ArticleDetails', {
//       article,
//     });
//   };

//   const renderArticle = ({item}) => (
//     <Pressable
//       style={styles.articleCard}
//       onPress={() => openArticle(item)}>

//       <Image
//         source={{uri: item.image}}
//         style={styles.articleImage}
//         resizeMode="cover"
//       />

//       <View style={styles.articleInfo}>
//         <Text
//           style={styles.articleTitle}
//           numberOfLines={3}>
//           {item.title}
//         </Text>

//         <View style={styles.dateRow}>
//           <CalendarDays
//             size={moderateScale(14)}
//             color="#A45B25"
//           />

//           <Text style={styles.articleDate}>
//             {item.date}
//           </Text>
//         </View>
//       </View>

//       <ChevronRight
//         size={moderateScale(20)}
//         color="#888888"
//       />
//     </Pressable>
//   );

//   return (
//     <View style={styles.container}>

//       <ScreenHeader
//         title="Articles"
//         navigation={navigation}
//       />

//       {/* SEARCH AND FILTER */}

//       <View style={styles.searchSection}>
//         <View style={styles.searchContainer}>
//           <Search
//             size={moderateScale(19)}
//             color="#888888"
//           />

//           <TextInput
//             style={styles.searchInput}
//             placeholder="Search articles..."
//             placeholderTextColor="#888888"
//             value={search}
//             onChangeText={setSearch}
//           />

//           {search.length > 0 && (
//             <Pressable onPress={() => setSearch('')}>
//               <X
//                 size={moderateScale(17)}
//                 color="#888888"
//               />
//             </Pressable>
//           )}
//         </View>

//         <Pressable
//           style={[
//             styles.filterButton,
//             selectedCategory !== 'All' &&
//               styles.activeFilterButton,
//           ]}
//           onPress={() => setFilterVisible(true)}>

//           <Filter
//             size={moderateScale(19)}
//             color="#FFFFFF"
//           />
//         </Pressable>
//       </View>

//       {/* SELECTED CATEGORY */}

//       {selectedCategory !== 'All' && (
//         <View style={styles.categoryRow}>
//           <Text style={styles.categoryText}>
//             Category: {selectedCategory}
//           </Text>

//           <Pressable
//             onPress={() => setSelectedCategory('All')}>
//             <Text style={styles.clearText}>Clear</Text>
//           </Pressable>
//         </View>
//       )}

//       {/* ARTICLE LIST */}

//       <FlatList
//         data={filteredArticles}
//         renderItem={renderArticle}
//         keyExtractor={item => item.id}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//         ListEmptyComponent={
//           <View style={styles.emptyContainer}>
//             <Search
//               size={moderateScale(35)}
//               color="#B5A69B"
//             />

//             <Text style={styles.emptyTitle}>
//               No articles found
//             </Text>

//             <Text style={styles.emptyDescription}>
//               Try searching with another keyword.
//             </Text>
//           </View>
//         }
//       />

//       {/* CATEGORY FILTER MODAL */}

//       <Modal
//         visible={filterVisible}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setFilterVisible(false)}>

//         <Pressable
//           style={styles.modalOverlay}
//           onPress={() => setFilterVisible(false)}>

//           <Pressable
//             style={styles.filterModal}
//             onPress={() => {}}>

//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>
//                 Filter Articles
//               </Text>

//               <Pressable
//                 onPress={() => setFilterVisible(false)}>
//                 <X
//                   size={moderateScale(22)}
//                   color="#61230F"
//                 />
//               </Pressable>
//             </View>

//             {CATEGORIES.map(category => {
//               const selected =
//                 selectedCategory === category;

//               return (
//                 <Pressable
//                   key={category}
//                   style={styles.categoryOption}
//                   onPress={() => {
//                     setSelectedCategory(category);
//                     setFilterVisible(false);
//                   }}>

//                   <Text style={styles.categoryOptionText}>
//                     {category}
//                   </Text>

//                   {selected && (
//                     <Check
//                       size={moderateScale(19)}
//                       color="#700F18"
//                     />
//                   )}
//                 </Pressable>
//               );
//             })}
//           </Pressable>
//         </Pressable>
//       </Modal>
//     </View>
//   );
// };

// export default ArticlesScreen;

// // STYLES

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.background,
//   },

//   searchSection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(15),
//     paddingTop: moderateScale(15),
//     paddingBottom: moderateScale(5),
//     gap: moderateScale(10),
//   },

//   searchContainer: {
//     flex: 1,
//     height: moderateScale(42),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#E5DED6',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: moderateScale(11),
//     gap: moderateScale(9),
//   },

//   searchInput: {
//     flex: 1,
//     height: '100%',
//     fontSize: fontSize(13),
//     color: theme.colors.text,
//   },

//   filterButton: {
//     width: moderateScale(39),
//     height: moderateScale(42),
//     backgroundColor: '#61230F',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   activeFilterButton: {
//     backgroundColor: '#700F18',
//   },

//   categoryRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: moderateScale(17),
//     paddingVertical: moderateScale(8),
//   },

//   categoryText: {
//     fontSize: fontSize(12),
//     color: '#61230F',
//   },

//   clearText: {
//     fontSize: fontSize(12),
//     color: '#700F18',
//     fontWeight: '600',
//   },

//   listContent: {
//     paddingHorizontal: moderateScale(15),
//     paddingTop: moderateScale(14),
//     paddingBottom: moderateScale(25),
//   },

//   articleCard: {
//     minHeight: moderateScale(102),
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#EAE3DC',
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: moderateScale(11),
//     marginBottom: moderateScale(12),
//     gap: moderateScale(11),
//   },

//   articleImage: {
//     width: moderateScale(92),
//     height: moderateScale(78),
//     borderRadius: moderateScale(12),
//     backgroundColor: '#E8DDD0',
//   },

//   articleInfo: {
//     flex: 1,
//     justifyContent: 'center',
//   },

//   articleTitle: {
//     fontSize: fontSize(14),
//     lineHeight: moderateScale(19),
//     fontWeight: '700',
//     color: '#38251E',
//     marginBottom: moderateScale(9),
//   },

//   dateRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: moderateScale(5),
//   },

//   articleDate: {
//     fontSize: fontSize(11),
//     color: '#806F64',
//   },

//   emptyContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: moderateScale(70),
//   },

//   emptyTitle: {
//     fontSize: fontSize(16),
//     fontWeight: '700',
//     color: '#61230F',
//     marginTop: moderateScale(12),
//   },

//   emptyDescription: {
//     fontSize: fontSize(12),
//     color: '#888888',
//     marginTop: moderateScale(5),
//   },

//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'center',
//     paddingHorizontal: moderateScale(25),
//   },

//   filterModal: {
//     backgroundColor: '#FFFFFF',
//     padding: moderateScale(17),
//     borderRadius: moderateScale(8),
//   },

//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: moderateScale(12),
//   },

//   modalTitle: {
//     fontSize: fontSize(17),
//     fontWeight: '700',
//     color: '#61230F',
//   },

//   categoryOption: {
//     minHeight: moderateScale(45),
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#EFE9E3',
//   },

//   categoryOptionText: {
//     fontSize: fontSize(14),
//     color: '#38251E',
//   },
// }));
