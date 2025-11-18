import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <div className='bg-gradient-to-r from-blue-500 to-purple-600 py-12'>
      <div className='mx-auto px-4'>
        <h1 className='text-4xl md:text-5xl font-bold text-white text-center mb-2'>World News</h1>
        <p className='text-white/90 text-center mb-8'>Stay updated with the latest news from around the globe</p>

        <form onSubmit={handleSubmit} className='relative max-w-2xl mx-auto'>
          <Search className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none z-10' />

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type='text'
            placeholder='Search for news, topics, keywords...'
            className='relative w-full rounded-xl bg-white pl-12 pr-32 py-4 text-gray-800 placeholder-gray-400 border-2
            border-transparent shadow-xl outline-none'
          />

          <div className='absolute right-2 top-1/2 -translate-y-1/2 flex gap-2 z-20'>
            {query && (
              <button
                type='button'
                onClick={handleClear}
                className='p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100 cursor-pointer'
              >
                <X className='w-5 h-5' />
              </button>
            )}

            <button
              type='submit'
              className='px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-300
                ease-in-out font-medium cursor-pointer shadow hover:shadow-lg hover:scale-105 active:scale-95'
            >
              Search
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchBar;
