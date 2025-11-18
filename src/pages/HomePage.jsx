import React, { useEffect, useState } from 'react';

import { getTopHeadlines, getNewsByCategory, searchNews } from '../api/news';

import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import NewsCard from '../components/NewsCard';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const HomePage = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [activeCategory, setActiveCategory] = useState('general');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchNewsData = async (category, query = '') => {
    try {
      setLoading(true);
      setError(false);

      let data;
      if (query) {
        data = await searchNews(query);
      } else if (category === 'general') {
        data = await getTopHeadlines();
      } else {
        data = await getNewsByCategory(category);
      }

      const { articles } = data;
      setNews(articles || []);
    } catch (error) {
      setError(true);
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchNewsData(activeCategory, searchQuery);
    })();
  }, [activeCategory, searchQuery]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSearchQuery('');
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <div className='min-h-screen bg-gray-50'>
      <SearchBar onSearch={handleSearch} />
      <CategoryFilter activeCategory={activeCategory} onCategoryChange={handleCategoryChange} />

      <div className='container mx-auto px-4 py-8'>
        {searchQuery && (
          <div className='mb-6'>
            <h2 className='text-2xl font-bold text-gray-800'>
              Search results for: <span className='text-blue-600'>"{searchQuery}"</span>
            </h2>
            <p className='text-gray-600 mt-1'>Found {news.length} articles</p>
          </div>
        )}

        {loading && <LoadingSpinner />}

        {error && (
          <div className='text-center py-20'>
            <p className='text-red-500 text-xl mb-4'>Failed to load news</p>
            <button
              type={'submit'}
              onClick={() => fetchNewsData(activeCategory, searchQuery)}
              className='px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition cursor-pointer'
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && news.length === 0 && (
          <div className='text-center py-20'>
            <p className='text-gray-500 text-xl'>No news found</p>
          </div>
        )}

        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {news.map((article, index) => (
            <NewsCard key={index} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
