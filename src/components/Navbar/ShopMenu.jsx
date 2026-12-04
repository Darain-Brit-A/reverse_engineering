import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SLIDES, shopHref } from '../HeroCarousel/carouselData';
import {
  AccessoriesIcon,
  ArrowUpRightIcon,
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

// Colour, description, photo and link all come from the matching home carousel slide.
const slideFor = (label) => SLIDES.find((slide) => slide.label === label);

/**
 * "Shop" item with a white categories dropdown: a grey "CATEGORIES" heading, then each category
 * with its icon (outlined in the category colour) in a soft grey box, its name in bold and its
 * carousel description in grey. On desktop the hovered category's photo shows on the right.
 * Every category (and the photo) opens the catalogue filtered to that category.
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

  // After choosing a category: close the dropdown (and the mobile panel).
  function close() {
    setOpen(false);
    onNavigate?.();
  }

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
              const slide = slideFor(category.label);
              return (
                <li key={category.label}>
                  <Link
                    to={shopHref(slide)}
                    className={styles.menuLink}
                    style={{ '--category-color': slide.color }}
                    data-previewed={isDesktop && preview === category.label}
                    onMouseEnter={() => setPreview(category.label)}
                    onFocus={() => setPreview(category.label)}
                    onClick={close}
                  >
                    <span className={styles.menuIconBox}>
                      <CategoryIcon />
                    </span>
                    <span className={styles.menuText}>
                      <span className={styles.menuName}>{category.label}</span>
                      <span className={styles.menuDescription}>{slide.description}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* `key` remounts the preview on every hover change, which replays its fade-in. */}
        {isDesktop && <CategoryPreview key={preview} label={preview} onClick={close} />}
      </div>
    </li>
  );
}

const pad = (n) => String(n).padStart(2, '0');

// Large photo on the right of the dropdown for the hovered category. Clicking it opens the
// catalogue filtered to that category. It repeats the list link, so it's kept out of the tab order.
function CategoryPreview({ label, onClick }) {
  const index = SLIDES.findIndex((slide) => slide.label === label);
  const slide = SLIDES[index];
  if (!slide) return null;
  return (
    <Link to={shopHref(slide)} className={styles.menuPreview} tabIndex={-1} aria-hidden="true" onClick={onClick}>
      <img src={slide.image} alt="" className={styles.menuPreviewImage} />
      <span className={styles.menuPreviewText}>
        <span className={styles.menuPreviewIndex}>
          {pad(index + 1)} / {pad(SLIDES.length)}
        </span>
        <span className={styles.menuPreviewName}>{slide.label}</span>
        <span className={styles.menuPreviewBrowse}>
          Browse collection
          <ArrowUpRightIcon size={14} />
        </span>
      </span>
    </Link>
  );
}
