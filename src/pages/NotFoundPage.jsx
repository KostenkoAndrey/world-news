import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4'>
      <div className='max-w-[1280px] w-full text-center'>
        <div className='relative'>
          <h1
            className='text-[180px] font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600
            leading-none select-none animate-pulse'
          >
            404
          </h1>
          <div className='absolute inset-0 blur-3xl bg-gradient-to-r from-blue-200 to-purple-200 opacity-30 -z-10'></div>
        </div>

        <h2 className='text-3xl font-bold text-gray-800 mb-4'>Ой! Сторінку не знайдено</h2>

        <p className='text-lg text-gray-600 mb-8 mx-auto'>
          Сторінка яку ви шукаєте, можливо була видалена, переміщена або тимчасово недоступна.
        </p>

        <div className='flex gap-4 justify-center'>
          <Link
            to='/'
            className='inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600
            text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200'
          >
            <Home className='w-5 h-5' />
            Повернутися на головну
          </Link>
        </div>

        <div className='mt-12 flex justify-center gap-8 text-gray-400'>
          <div className='w-200 h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent rounded'></div>
          <div className='w-200 h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent rounded'></div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
