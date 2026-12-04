import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import OffersPage from './pages/Offers/OffersPage';

// Lazy-loaded so the 3D library is only downloaded when someone opens the PC Builder.
const PcBuilderPage = lazy(() => import('./pages/PcBuilder/PcBuilderPage'));

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <Navbar isHome={pathname === '/'} />
      <main id="main">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={null} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/pc-builder" element={<PcBuilderPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
