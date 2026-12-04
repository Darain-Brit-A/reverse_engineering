import { CheckIcon } from '../Icons/Icons';
import { formatRupees } from '../../pages/PcBuilder/pcBuilderData';
import styles from './PcBuilder.module.css';

// A product option in the middle grid. Clicking it chooses it; clicking again un-chooses it.
export default function ProductCard({ product, selected, onToggle }) {
  return (
    <button
      type="button"
      className={`${styles.card} ${selected ? styles.cardSelected : ''}`}
      aria-pressed={selected}
      data-cursor="view"
      onClick={() => onToggle(product.id)}
    >
      {selected && (
        <span className={styles.cardTick} aria-hidden="true">
          <CheckIcon size={12} />
        </span>
      )}
      <span className={styles.cardBrand}>{product.brand}</span>
      <span className={styles.cardName}>{product.name}</span>
      <span className={styles.specs}>
        {product.specs.map((spec) => (
          <span key={spec} className={styles.spec}>
            {spec}
          </span>
        ))}
      </span>
      <span className={styles.cardPrice}>{formatRupees(product.price)}</span>
      <span className={styles.cardStock}>{product.stock} left</span>
    </button>
  );
}
