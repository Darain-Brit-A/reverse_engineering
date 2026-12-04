import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDownIcon } from '../Icons/Icons';
import { SHOP_CATEGORIES } from './navData';
import styles from './Navbar.module.css';

/**
 * "Shop" item with a categories dropdown.
 * - desktop: opens on hover, and also on click / keyboard.
 * - mobile: an accordion inside the hamburger panel, opened by tapping.
 */
export default function ShopMenu({ variant = 'desktop', onNavigate }) {
  const [open, setOpen] = useState(false);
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

      <ul id={menuId} className={`${styles.menu} ${open ? styles.menuOpen : ''}`}>
        {SHOP_CATEGORIES.map((category) => (
          <li key={category.label}>
            <a
              href={category.href}
              className={styles.menuLink}
              onClick={() => {
                setOpen(false);
                onNavigate?.();
              }}
            >
              {category.label}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}
