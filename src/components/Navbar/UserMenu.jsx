import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDownIcon, HeartIcon, OrdersIcon, ProfileIcon, SignOutIcon } from '../Icons/Icons';
import styles from './Navbar.module.css';

// The account links. They point to placeholders until those pages exist.
const ACCOUNT_LINKS = [
  { label: 'Profile', href: '#profile', Icon: ProfileIcon },
  { label: 'Orders', href: '#orders', Icon: OrdersIcon },
  { label: 'Wishlist', to: '/wishlist', Icon: HeartIcon },
];

/**
 * Shown in place of "Sign in" once someone is signed in: a pill with their name. Clicking it
 * opens a white dropdown with the name, the email in smaller text, then Profile, Orders and
 * Wishlist (each with an icon) and a red Sign out.
 */
export default function UserMenu({ user, onSignOut }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuId = useId();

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

  return (
    <div ref={rootRef} className={`${styles.userMenu} ${styles.desktopOnly}`}>
      <button
        ref={buttonRef}
        type="button"
        className={`${styles.signIn} ${styles.userButton}`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {/* Lavender circle with the first letter of the name. */}
        <span className={styles.userAvatar} aria-hidden="true">
          {user.name.trim().charAt(0).toUpperCase()}
        </span>
        <span className={styles.userName}>{user.name}</span>
        <ChevronDownIcon className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} />
      </button>

      <div id={menuId} className={`${styles.userDropdown} ${open ? styles.userDropdownOpen : ''}`}>
        <div className={styles.userHeader}>
          <p className={styles.userHeaderName}>{user.name}</p>
          <p className={styles.userHeaderEmail}>{user.email}</p>
        </div>

        <ul className={styles.userList}>
          {ACCOUNT_LINKS.map(({ label, href, to, Icon }) => (
            <li key={label}>
              {to ? (
                <Link to={to} className={styles.userItem} onClick={() => setOpen(false)}>
                  <Icon />
                  {label}
                </Link>
              ) : (
                <a href={href} className={styles.userItem} onClick={() => setOpen(false)}>
                  <Icon />
                  {label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`${styles.userItem} ${styles.signOut}`}
          onClick={() => {
            setOpen(false);
            onSignOut();
          }}
        >
          <SignOutIcon />
          Sign out
        </button>
      </div>
    </div>
  );
}
