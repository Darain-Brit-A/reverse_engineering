import { ChevronDownIcon } from '../Icons/Icons';
import styles from './NewIn.module.css';

/** Page buttons under the product grid: previous, 1 2 …, next. Hidden when there's one page. */
export default function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null;
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

  return (
    <nav className={styles.pagination} aria-label="Catalogue pages">
      <button
        type="button"
        className={styles.pageArrow}
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        <ChevronDownIcon className={styles.chevronLeft} />
      </button>
      {pages.map((number) => (
        <button
          key={number}
          type="button"
          className={styles.pageButton}
          aria-label={`Page ${number}`}
          aria-current={number === page ? 'page' : undefined}
          onClick={() => onChange(number)}
        >
          {number}
        </button>
      ))}
      <button
        type="button"
        className={styles.pageArrow}
        aria-label="Next page"
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
      >
        <ChevronDownIcon className={styles.chevronRight} />
      </button>
    </nav>
  );
}
