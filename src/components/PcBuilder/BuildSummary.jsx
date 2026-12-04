import { useId } from 'react';
import { BoltIcon, CartIcon } from '../Icons/Icons';
import { formatRupees } from '../../pages/PcBuilder/pcBuilderData';
import styles from './PcBuilder.module.css';

/**
 * White panel under the 3D window: "Open up" slider, power use, totals,
 * Add PC to Cart, and Start again.
 */
export default function BuildSummary({
  explode,
  onExplodeChange,
  watts,
  total,
  message,
  onAddToCart,
  onReset,
}) {
  const sliderId = useId();

  return (
    <div className={styles.summary}>
      <div className={styles.summaryRow}>
        <label htmlFor={sliderId} className={styles.openUpLabel}>
          Open up
        </label>
        <input
          id={sliderId}
          type="range"
          min="0"
          max="100"
          value={Math.round(explode * 100)}
          onChange={(e) => onExplodeChange(Number(e.target.value) / 100)}
          className={styles.slider}
          style={{ '--fill': `${explode * 100}%` }}
        />
      </div>

      <div className={styles.summaryRow}>
        <span className={styles.powerLabel}>
          <BoltIcon className={styles.bolt} />
          Power use
        </span>
        <strong className={styles.summaryValue}>{watts}W</strong>
      </div>

      <hr className={styles.summaryDivider} />

      <div className={`${styles.summaryRow} ${styles.mutedRow}`}>
        <span>Parts</span>
        <span>{formatRupees(total)}</span>
      </div>
      <div className={styles.summaryRow}>
        <strong className={styles.summaryValue}>Price</strong>
        <strong className={styles.summaryValue}>{formatRupees(total)}</strong>
      </div>

      <p className={styles.summaryHint} aria-live="polite">
        {message}
      </p>

      <button type="button" className={styles.addToCart} onClick={onAddToCart}>
        <CartIcon size={18} />
        Add PC to Cart
      </button>
      <button type="button" className={styles.startAgain} onClick={onReset}>
        Start again
      </button>
    </div>
  );
}
