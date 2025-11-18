import { Link } from 'react-router-dom';
import { Newspaper } from 'lucide-react';

const Header = () => {
  return (
    <header className='bg-white text-gray-600 border-b shadow-sm sticky top-0 z-50'>
      <div className='flex items-center justify-between mx-auto max-w-screen-xl p-4'>
        <Link
          to='/'
          className='inline-flex items-center gap-2 text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors'
        >
          <Newspaper className='w-8 h-8 text-blue-500' />
          WorldNews
        </Link>

        <nav className='flex gap-6'>
          <Link to='/' className='text-lg font-semibold text-gray-600 hover:text-blue-600 transition-colors'>
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
