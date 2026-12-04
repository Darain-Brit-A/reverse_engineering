import { useEffect, useRef } from 'react';
import { SearchIcon } from '../Icons/Icons';
import styles from './Navbar.module.css';

/**
 * Search input. With `shortcut`, pressing "/" anywhere on the page focuses it,
 * and a "/" key hint is shown at the end of the bar.
 */
export default function SearchBar({ className = '', shortcut = false }) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!shortcut) return undefined;

    function handleKeyDown(e) {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
      if (isTyping) return;
      e.preventDefault();
      inputRef.current?.focus();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [shortcut]);

  return (
    <form className={`${styles.search} ${className}`} role="search" onSubmit={(e) => e.preventDefault()}>
      <SearchIcon size={16} className={styles.searchIcon} />
      <input
        ref={inputRef}
        type="search"
        name="q"
        placeholder="Search devices, brands..."
        aria-label="Search devices and brands"
        aria-keyshortcuts={shortcut ? '/' : undefined}
        className={`${styles.searchInput} ${shortcut ? styles.searchInputWithHint : ''}`}
      />
      {shortcut && (
        <kbd className={styles.searchHint} aria-hidden="true">
          /
        </kbd>
      )}
    </form>
  );
}
