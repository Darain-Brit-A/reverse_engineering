import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { useCart } from '../../cart/CartContext';
import { useWishlist } from '../../wishlist/WishlistContext';
import { CartIcon, CloseIcon, HeartIcon, MenuIcon, OrdersIcon, ProfileIcon, SignOutIcon } from '../Icons/Icons';
import { NAV_LINKS } from './navData';
import useInView from '../../hooks/useInView';
import useScrolled from '../../hooks/useScrolled';
import { FOOTER_ID } from '../Footer/Footer';
import ScrollProgress from '../ScrollProgress/ScrollProgress';
import NavItemLink from './NavItemLink';
import SearchBar from './SearchBar';
import ShopMenu from './ShopMenu';
import UserMenu from './UserMenu';
import styles from './Navbar.module.css';

// Must match the breakpoint in Navbar.module.css.
const DESKTOP_QUERY = '(min-width: 1025px)';

/**
 * @param {boolean} isHome  The logo box is white on the home page and black on other pages.
 */
export default function Navbar({ isHome = true }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);
  const { user, signOut } = useAuth();
  const { count: cartCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  // Remember the page we are on, so signing in can send people back to it.
  const { pathname } = useLocation();
  // Slide the navbar up out of view while the footer is on screen, but only after the page has been
  // scrolled: on a short page (like Sign in) the footer is already in view at the top, and the
  // navbar has to stay visible there.
  const footerInView = useInView(FOOTER_ID);
  const scrolled = useScrolled();
  const hidden = footerInView && scrolled;

  // Close the mobile panel on Escape, or when the window grows to desktop size.
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    function handleKeyDown(e) {
      if (e.key === 'Escape') setMobileOpen(false);
    }
    function handleResize(e) {
      if (e.matches) setMobileOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleResize);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`${styles.header} ${isHome ? styles.headerDark : ''} ${hidden ? styles.headerHidden : ''}`}
    >
      <ScrollProgress />
      <nav className={styles.nav} aria-label="Main">
        <Link to="/" className={styles.logo}>
          <span className={`${styles.logoMark} ${isHome ? styles.logoMarkLight : styles.logoMarkDark}`} aria-hidden="true">
            N
          </span>
          nexora
        </Link>

        <ul className={styles.links}>
          <ShopMenu />
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <NavItemLink link={link} className={styles.link} />
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <SearchBar className={`${styles.desktopSearch} ${styles.desktopOnly}`} shortcut />

          <Link
            to="/wishlist"
            className={`${styles.iconLink} ${styles.cartLink} ${styles.desktopOnly}`}
            aria-label={wishlistCount > 0 ? `Wishlist, ${wishlistCount} ${wishlistCount === 1 ? 'item' : 'items'}` : 'Wishlist'}
          >
            <HeartIcon />
            {wishlistCount > 0 && (
              <span className={styles.cartBadge} aria-hidden="true">
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            className={`${styles.iconLink} ${styles.cartLink}`}
            aria-label={cartCount > 0 ? `Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}` : 'Cart'}
          >
            <CartIcon />
            {cartCount > 0 && (
              <span className={styles.cartBadge} aria-hidden="true">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <UserMenu user={user} onSignOut={signOut} />
          ) : (
            <Link to="/login" state={{ from: pathname }} className={`${styles.signIn} ${styles.desktopOnly}`}>
              Sign in
            </Link>
          )}

          <button
            type="button"
            className={styles.menuToggle}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={styles.mobilePanel} hidden={!mobileOpen}>
        <SearchBar className={styles.mobileSearch} />

        <ul className={styles.mobileLinks}>
          <ShopMenu variant="mobile" onNavigate={closeMobile} />
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <NavItemLink link={link} className={styles.mobileLink} onClick={closeMobile} />
            </li>
          ))}
          <li>
            <Link to="/wishlist" className={styles.mobileLink} onClick={closeMobile}>
              <HeartIcon />
              Wishlist
            </Link>
          </li>
          {user ? (
            <>
              <li className={styles.mobileUser}>
                <p className={styles.mobileUserName}>{user.name}</p>
                <p className={styles.mobileUserEmail}>{user.email}</p>
              </li>
              <li>
                <a href="#profile" className={styles.mobileLink} onClick={closeMobile}>
                  <ProfileIcon />
                  Profile
                </a>
              </li>
              <li>
                <a href="#orders" className={styles.mobileLink} onClick={closeMobile}>
                  <OrdersIcon />
                  Orders
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className={`${styles.mobileLink} ${styles.mobileSignOut}`}
                  onClick={() => {
                    closeMobile();
                    signOut();
                  }}
                >
                  <SignOutIcon />
                  Sign out
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link to="/login" state={{ from: pathname }} className={styles.mobileLink} onClick={closeMobile}>
                Sign in
              </Link>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
