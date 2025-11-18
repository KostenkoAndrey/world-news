import React from 'react';
import { Newspaper } from 'lucide-react';

const LoadingSpinner = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50'>
      <div className='relative'>
        <div className='absolute inset-0 rounded-full border-4 border-blue-200 animate-ping opacity-75'></div>

        <div className='relative bg-white p-6 rounded-full shadow-lg'>
          <Newspaper className='w-12 h-12 text-blue-500 animate-pulse' />
        </div>
      </div>

      <h2 className='mt-8 text-2xl font-bold text-gray-800'>WorldNews</h2>
    </div>
  );
};

export default LoadingSpinner;
