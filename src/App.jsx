import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import OffersPage from './pages/Offers/OffersPage';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={null} />
          <Route path="/offers" element={<OffersPage />} />
        </Routes>
      </main>
    </>
  );
}
