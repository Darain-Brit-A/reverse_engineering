import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FilterSidebar from '../../components/NewIn/FilterSidebar';
import Pagination from '../../components/NewIn/Pagination';
import ProductTile from '../../components/NewIn/ProductTile';
import SortMenu from '../../components/NewIn/SortMenu';
import { SearchIcon } from '../../components/Icons/Icons';
import {
  BRANDS,
  CATEGORIES,
  DEFAULT_FILTERS,
  PAGE_SIZE,
  PRODUCTS,
  RATINGS,
  SORT_OPTIONS,
  selectProducts,
} from './newInData';
import styles from './NewInPage.module.css';

// Filters to start from: the defaults, plus the category from `?category=` when it's a real one.
function filtersFor(category) {
  return CATEGORIES.includes(category) ? { ...DEFAULT_FILTERS, category } : DEFAULT_FILTERS;
}

export default function NewInPage() {
  // e.g. /new-in?category=Laptops from a home carousel slide opens with Laptops filtered.
  const [searchParams] = useSearchParams();
  const urlCategory = searchParams.get('category');
  // `draft` is what's ticked in the sidebar; `applied` is what the grid uses after "Apply Filters".
  const [draft, setDraft] = useState(() => filtersFor(urlCategory));
  const [applied, setApplied] = useState(() => filtersFor(urlCategory));

  // Following another category link while already on this page switches the filter too.
  useEffect(() => {
    setDraft(filtersFor(urlCategory));
    setApplied(filtersFor(urlCategory));
  }, [urlCategory]);
  const [search, setSearch] = useState('');
  const [sortId, setSortId] = useState(SORT_OPTIONS[0].id);
  const [page, setPage] = useState(1);

  const visible = selectProducts(PRODUCTS, applied, search, sortId);
  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageItems = visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  // New filters, search or sort start again from page 1.
  useEffect(() => {
    setPage(1);
  }, [applied, search, sortId]);

  function goToPage(next) {
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetFilters() {
    setDraft(DEFAULT_FILTERS);
    setApplied(DEFAULT_FILTERS);
  }

  return (
    <section className={styles.page} aria-labelledby="new-in-title">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>All collections</p>
          <h1 id="new-in-title" className={styles.title}>
            Explore Catalogue
          </h1>
          <p className={styles.count} aria-live="polite">
            Showing {visible.length} of {PRODUCTS.length} premium electronics
          </p>
        </div>

        <div className={styles.tools}>
          <label className={styles.search}>
            <SearchIcon size={16} className={styles.searchIcon} />
            <span className={styles.visuallyHidden}>Search in catalogue</span>
            <input
              type="search"
              placeholder="Search in catalogue"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </label>
          <SortMenu options={SORT_OPTIONS} value={sortId} onChange={setSortId} />
        </div>
      </header>

      <hr className={styles.rule} />

      <div className={styles.layout}>
        <FilterSidebar
          draft={draft}
          onChange={setDraft}
          onApply={() => setApplied(draft)}
          onReset={resetFilters}
          categories={CATEGORIES}
          brands={BRANDS}
          ratings={RATINGS}
        />

        {visible.length > 0 ? (
          <div>
            <ul className={styles.grid}>
              {pageItems.map((product) => (
                <li key={product.id}>
                  <ProductTile product={product} />
                </li>
              ))}
            </ul>
            <Pagination page={currentPage} pageCount={pageCount} onChange={goToPage} />
          </div>
        ) : (
          <p className={styles.empty}>No products match your filters.</p>
        )}
      </div>
    </section>
  );
}
