import { DELIVERY_METHODS, deliveryFee } from '../../cart/pricing';
import formatRupees from '../../utils/formatRupees';
import styles from './Checkout.module.css';

/** Step 3: choose how the order is delivered. The choice updates the delivery line of the order summary at once. */
export default function DeliveryStep({ deliveryId, subtotal, onChange, onNext, onBack }) {
  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        onNext();
      }}
    >
      <fieldset className={styles.options}>
        <legend className={styles.visuallyHidden}>Delivery method</legend>
        {DELIVERY_METHODS.map((method) => {
          const fee = deliveryFee(method.id, subtotal);
          const selected = deliveryId === method.id;
          return (
            <label key={method.id} className={`${styles.option} ${selected ? styles.optionSelected : ''}`}>
              <input
                type="radio"
                name="delivery"
                value={method.id}
                checked={selected}
                onChange={() => onChange(method.id)}
                className={styles.radio}
              />
              <span className={styles.optionText}>
                <span className={styles.optionName}>{method.label}</span>
                <span className={styles.optionNote}>
                  {method.note}
                  {method.freeOver && method.fee > 0 ? `. Free over ${formatRupees(method.freeOver)}.` : ''}
                </span>
              </span>
              <span className={styles.optionFee}>{fee === 0 ? 'Free' : formatRupees(fee)}</span>
            </label>
          );
        })}
      </fieldset>

      <div className={styles.actions}>
        <button type="button" className={styles.secondary} onClick={onBack}>
          Back
        </button>
        <button type="submit" className={styles.primary}>
          Next
        </button>
      </div>
    </form>
  );
}
