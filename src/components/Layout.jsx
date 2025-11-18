import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

const Layout = () => {
  return (
    <div className='flex flex-col min-h-screen'>
      <Header />

      <main className='flex-1 max-w-[1280px] mx-auto w-full px-4 pt-8'>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
