import { FilterIcon, RotateIcon } from '../Icons/Icons';
import OptionGroup from './OptionGroup';
import PriceInput from './PriceInput';
import RatingFilter from './RatingFilter';
import styles from './NewIn.module.css';

function withAll(allLabel, values) {
  return [{ value: 'all', label: allLabel }, ...values.map((value) => ({ value, label: value }))];
}

/**
 * Left filter box. Edits a draft; products only change when "Apply Filters" is pressed.
 * "Reset" clears the filters straight away.
 */
export default function FilterSidebar({ draft, onChange, onApply, onReset, categories, brands, ratings }) {
  const update = (key) => (value) => onChange((current) => ({ ...current, [key]: value }));
  const step = (key) => (delta) =>
    onChange((current) => ({
      ...current,
      [key]: String((current[key] === '' ? 0 : Number(current[key])) + delta),
    }));

  return (
    <aside className={styles.sidebar} aria-label="Filters">
      <div className={styles.sidebarHeader}>
        <h2 className={styles.sidebarTitle}>
          <FilterIcon />
          Filters
        </h2>
        <button type="button" className={styles.resetButton} onClick={onReset}>
          <RotateIcon size={14} />
          Reset
        </button>
      </div>

      <form
        className={styles.sidebarForm}
        onSubmit={(e) => {
          e.preventDefault();
          onApply();
        }}
      >
        <div className={styles.sidebarScroll}>
          <OptionGroup
            legend="Category"
            name="category"
            options={withAll('All categories', categories)}
            value={draft.category}
            onChange={update('category')}
          />
          <OptionGroup
            legend="Brand"
            name="brand"
            options={withAll('All Brands', brands)}
            value={draft.brand}
            onChange={update('brand')}
          />

          <fieldset className={styles.group}>
            <legend className={styles.groupLegend}>Price range (₹)</legend>
            <div className={styles.priceRow}>
              <PriceInput label="Min" value={draft.minPrice} onChange={update('minPrice')} onStep={step('minPrice')} />
              <PriceInput label="Max" value={draft.maxPrice} onChange={update('maxPrice')} onStep={step('maxPrice')} />
            </div>
          </fieldset>

          <RatingFilter ratings={ratings} value={draft.minRating} onChange={update('minRating')} />
        </div>

        <div className={styles.sidebarFooter}>
          <button type="submit" className={styles.applyButton}>
            Apply Filters
          </button>
        </div>
      </form>
    </aside>
  );
}
