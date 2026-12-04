import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import BubbleCursor from './components/BubbleCursor/BubbleCursor';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import CreateAccountPage from './pages/Auth/CreateAccountPage';
import LoginPage from './pages/Auth/LoginPage';
import CartPage from './pages/Cart/CartPage';
import CheckoutPage from './pages/Checkout/CheckoutPage';
import HomePage from './pages/Home/HomePage';
import NewInPage from './pages/NewIn/NewInPage';
import OffersPage from './pages/Offers/OffersPage';
import ProductPage from './pages/Product/ProductPage';
import WishlistPage from './pages/Wishlist/WishlistPage';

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
            <Route path="/" element={<HomePage />} />
            <Route path="/new-in" element={<NewInPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/pc-builder" element={<PcBuilderPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/create-account" element={<CreateAccountPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <BubbleCursor />
    </>
  );
}
