import { Link } from 'react-router-dom';
import { Newspaper } from 'lucide-react';

const Footer = () => {
  return (
    <footer className='bg-white text-gray-600 border-t shadow-sm mt-auto'>
      <div className='mx-auto max-w-screen-xl p-6'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-4'>
          <Link
            to='/'
            className='inline-flex items-center gap-2 text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors'
          >
            <Newspaper className='w-6 h-6 text-blue-500' />
            WorldNews
          </Link>

          <div className='text-sm text-gray-500'>© {new Date().getFullYear()} WorldNews. All rights reserved.</div>

          <nav className='flex gap-6'>
            <Link to='/' className='text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors'>
              Privacy Policy
            </Link>
            <Link to='/' className='text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors'>
              Terms of Service
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
