import { SearchIcon } from '../Icons/Icons';
import styles from './Navbar.module.css';

export default function SearchBar({ className = '' }) {
  return (
    <form className={`${styles.search} ${className}`} role="search" onSubmit={(e) => e.preventDefault()}>
      <SearchIcon size={16} className={styles.searchIcon} />
      <input
        type="search"
        name="q"
        placeholder="Search products"
        aria-label="Search products"
        className={styles.searchInput}
      />
    </form>
  );
}
