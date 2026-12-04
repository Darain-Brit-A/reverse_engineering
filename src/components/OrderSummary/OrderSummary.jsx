import { useState } from 'react';
import { PROMO_RULES, getPricing } from '../../cart/pricing';
import { useCart } from '../../cart/CartContext';
import formatRupees from '../../utils/formatRupees';
import AvailableOffers from './AvailableOffers';
import styles from './OrderSummary.module.css';

/**
 * The tall box on the right of the cart and the checkout: the order totals and a promo code field.
 * `deliveryId` is the chosen delivery method (it changes the delivery line), `showItems` lists the
 * items above the totals, and `children` is the button area at the bottom (e.g. "Proceed to checkout").
 */
export default function OrderSummary({ deliveryId = 'standard', showItems = false, children }) {
  const { items, promoCode, applyPromo, removePromo } = useCart();
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState(null); // { ok, message } from the last Apply
  const pricing = getPricing(items, promoCode, deliveryId);
  const rule = PROMO_RULES[promoCode];
  // The code is saved, but the items in the cart no longer reach its minimum order.
  const belowMinimum = Boolean(rule) && pricing.discount === 0;

  function apply(code) {
    const result = applyPromo(code);
    setFeedback(result);
    if (result.ok) setInput('');
  }

  function handleApply(e) {
    e.preventDefault();
    apply(input);
  }

  function handleRemove() {
    removePromo();
    setFeedback(null);
  }

  return (
    <aside className={styles.summary} aria-labelledby="order-summary-title">
      <h2 id="order-summary-title" className={styles.title}>
        Order summary
      </h2>

      {showItems && (
        <ul className={styles.items}>
          {items.map((item) => (
            <li key={item.id} className={styles.itemLine}>
              <span className={styles.itemName}>
                {item.name} <span className={styles.itemQuantity}>&times; {item.quantity}</span>
              </span>
              <span>{formatRupees(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
      )}

      {/* ---------- Promo code ---------- */}
      {rule ? (
        <div className={styles.applied}>
          <p className={styles.appliedText}>
            <strong>{promoCode}</strong> {rule.description}
          </p>
          <button type="button" className={styles.removePromo} onClick={handleRemove}>
            Remove
          </button>
        </div>
      ) : (
        <form className={styles.promo} onSubmit={handleApply}>
          <label htmlFor="promo-code" className={styles.promoLabel}>
            Promo code
          </label>
          <div className={styles.promoRow}>
            <input
              id="promo-code"
              type="text"
              className={styles.promoInput}
              placeholder="Enter code"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setFeedback(null);
              }}
            />
            <button type="submit" className={styles.apply} disabled={!input.trim()}>
              Apply
            </button>
          </div>
        </form>
      )}
      {/* The result of Apply, read out by screen readers. */}
      <p className={`${styles.feedback} ${feedback && !feedback.ok ? styles.feedbackError : ''}`} aria-live="polite">
        {belowMinimum
          ? `Add ${formatRupees(rule.minimum - pricing.subtotal)} more to use ${promoCode}.`
          : (feedback?.message ?? '')}
      </p>

      {/* The Offers page codes, one click to apply. Hidden once a code is in use. */}
      {!rule && <AvailableOffers subtotal={pricing.subtotal} onApply={apply} />}

      {/* ---------- Totals ---------- */}
      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>
            Subtotal ({pricing.count} {pricing.count === 1 ? 'item' : 'items'})
          </dt>
          <dd>{formatRupees(pricing.subtotal)}</dd>
        </div>
        {pricing.discount > 0 && (
          <div className={`${styles.row} ${styles.discount}`}>
            <dt>Discount ({promoCode})</dt>
            <dd>&minus;{formatRupees(pricing.discount)}</dd>
          </div>
        )}
        <div className={styles.row}>
          <dt>Delivery</dt>
          <dd>{pricing.delivery === 0 ? 'Free' : formatRupees(pricing.delivery)}</dd>
        </div>
        <div className={`${styles.row} ${styles.total}`}>
          <dt>Total</dt>
          <dd>{formatRupees(pricing.total)}</dd>
        </div>
      </dl>

      {children}
    </aside>
  );
}
