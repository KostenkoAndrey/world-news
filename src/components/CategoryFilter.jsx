import React from 'react';
import { categories } from '../constants/index.js';

const CategoryFilter = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className='shadow-sm border-b mx-auto px-4'>
      <div className='flex gap-2 overflow-x-auto py-4 scrollbar-hide'>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 font-medium
                cursor-pointer
                ${
                  activeCategory === category.id
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
          >
            <span>{category.icon}</span>
            <span>{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
