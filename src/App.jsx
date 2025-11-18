import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

import './index.css';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));
const Layout = lazy(() => import('./components/Layout.jsx'));
const LoadingSpinner = lazy(() => import('./components/LoadingSpinner.jsx'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<HomePage />} />
        </Route>
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export default App;
