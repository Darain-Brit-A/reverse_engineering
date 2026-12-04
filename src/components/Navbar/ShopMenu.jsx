import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SLIDES } from '../HeroCarousel/carouselData';
import {
  AccessoriesIcon,
  ChevronDownIcon,
  HeadphonesIcon,
  LaptopIcon,
  SmartphoneIcon,
  SmartwatchIcon,
  TabletIcon,
} from '../Icons/Icons';
import { SHOP_CATEGORIES } from './navData';
import styles from './Navbar.module.css';

const CATEGORY_ICONS = {
  smartphone: SmartphoneIcon,
  laptop: LaptopIcon,
  headphones: HeadphonesIcon,
  smartwatch: SmartwatchIcon,
  tablet: TabletIcon,
  accessories: AccessoriesIcon,
};

// The preview reuses the same image (or placeholder gradient) as the home carousel's matching card.
const slideFor = (label) => SLIDES.find((slide) => slide.label === label);

/**
 * "Shop" item with a categories dropdown: a "Categories" heading, each category with its
 * icon in a rounded box, and (desktop) a preview image of the hovered category.
 * - desktop: opens on hover, and also on click / keyboard.
 * - mobile: an accordion inside the hamburger panel, opened by tapping.
 */
export default function ShopMenu({ variant = 'desktop', onNavigate }) {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(SHOP_CATEGORIES[0].label);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const openedByHover = useRef(false);
  const menuId = useId();
  const isDesktop = variant === 'desktop';

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return undefined;

    function handlePointerDown(e) {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  function handleClick() {
    // A click right after hovering should keep the menu open, not toggle it shut.
    if (openedByHover.current) {
      openedByHover.current = false;
      setOpen(true);
      return;
    }
    setOpen((value) => !value);
  }

  const hoverProps = isDesktop
    ? {
        onMouseEnter: () => {
          openedByHover.current = !open;
          setOpen(true);
        },
        onMouseLeave: () => {
          openedByHover.current = false;
          setOpen(false);
        },
      }
    : {};

  return (
    <li
      ref={rootRef}
      className={`${styles.shop} ${isDesktop ? styles.shopDesktop : styles.shopMobile}`}
      {...hoverProps}
    >
      <button
        ref={buttonRef}
        type="button"
        className={styles.shopButton}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={handleClick}
      >
        Shop
        <ChevronDownIcon className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} />
      </button>

      <div id={menuId} className={`${styles.menu} ${open ? styles.menuOpen : ''}`}>
        <div className={styles.menuList}>
          <p className={styles.menuHeading}>Categories</p>
          <ul>
            {SHOP_CATEGORIES.map((category) => {
              const CategoryIcon = CATEGORY_ICONS[category.icon];
              return (
                <li key={category.label}>
                  <Link
                    to={category.to}
                    className={styles.menuLink}
                    data-previewed={isDesktop && preview === category.label}
                    onMouseEnter={() => setPreview(category.label)}
                    onFocus={() => setPreview(category.label)}
                    onClick={() => {
                      setOpen(false);
                      onNavigate?.();
                    }}
                  >
                    <span className={styles.menuIconBox}>
                      <CategoryIcon />
                    </span>
                    {category.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* `key` remounts the preview on every hover change, which replays its fade-in. */}
        {isDesktop && <CategoryPreview key={preview} slide={slideFor(preview)} />}
      </div>
    </li>
  );
}

// Large card on the right of the dropdown showing the hovered category's image.
function CategoryPreview({ slide }) {
  if (!slide) return null;
  return (
    <div
      className={styles.menuPreview}
      style={{ '--card-from': slide.gradient[0], '--card-to': slide.gradient[1] }}
      aria-hidden="true"
    >
      {slide.image ? (
        <img src={slide.image} alt="" className={styles.menuPreviewImage} />
      ) : (
        <span className={styles.menuPreviewLabel}>{slide.label}</span>
      )}
    </div>
  );
}
