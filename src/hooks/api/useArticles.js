
import {useEffect, useState, useCallback} from 'react';
import articleService from '../../api/services/articleService';

const useArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchArticles = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await articleService.getArticles();

      if (response.success) {
        setArticles(response.data || []);
      } else {
        setArticles([]);
        setError('Unable to fetch articles');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  return {
    articles,
    loading,
    error,
    refetch: fetchArticles,
  };
};

export default useArticles;
