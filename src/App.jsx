import { Route, Routes, useLocation } from 'react-router-dom';
import BubbleCursor from './components/BubbleCursor/BubbleCursor';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import OffersPage from './pages/Offers/OffersPage';

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <Navbar isHome={pathname === '/'} />
      <main id="main">
        <Routes>
          <Route path="/" element={null} />
          <Route path="/offers" element={<OffersPage />} />
        </Routes>
      </main>
      <Footer />
      <BubbleCursor />
    </>
  );
}
