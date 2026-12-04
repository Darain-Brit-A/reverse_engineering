import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartIcon, CloseIcon, HeartIcon, MenuIcon } from '../Icons/Icons';
import { NAV_LINKS } from './navData';
import useInView from '../../hooks/useInView';
import { FOOTER_ID } from '../Footer/Footer';
import ScrollProgress from '../ScrollProgress/ScrollProgress';
import NavItemLink from './NavItemLink';
import SearchBar from './SearchBar';
import ShopMenu from './ShopMenu';
import styles from './Navbar.module.css';

// Must match the breakpoint in Navbar.module.css.
const DESKTOP_QUERY = '(min-width: 1025px)';

/**
 * @param {boolean} isHome  The logo box is white on the home page and black on other pages.
 */
export default function Navbar({ isHome = true }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);
  // Slide the navbar up out of view while the footer is on screen.
  const footerInView = useInView(FOOTER_ID);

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
      className={`${styles.header} ${isHome ? styles.headerDark : ''} ${footerInView ? styles.headerHidden : ''}`}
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

          <a href="#wishlist" className={`${styles.iconLink} ${styles.desktopOnly}`} aria-label="Wishlist">
            <HeartIcon />
          </a>

          <a href="#cart" className={styles.iconLink} aria-label="Cart">
            <CartIcon />
          </a>

          <a href="#sign-in" className={`${styles.signIn} ${styles.desktopOnly}`}>
            Sign in
          </a>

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
            <a href="#wishlist" className={styles.mobileLink} onClick={closeMobile}>
              <HeartIcon />
              Wishlist
            </a>
          </li>
          <li>
            <a href="#sign-in" className={styles.mobileLink} onClick={closeMobile}>
              Sign in
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
