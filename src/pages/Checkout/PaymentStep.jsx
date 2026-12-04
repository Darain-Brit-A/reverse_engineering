import { useCart } from '../../cart/CartContext';
import { GST_RATE, getPricing } from '../../cart/pricing';
import { ArrowLeftIcon, CheckIcon } from '../../components/Icons/Icons';
import formatRupees from '../../utils/formatRupees';
import { EXPECTED_DELIVERY, PAYMENT_METHODS, VPA } from './paymentData';
import styles from './Checkout.module.css';

/**
 * Step 4, the inside of the "Simulated Payment" box: three payment methods in a row, the virtual
 * payment address, a box with the figures for the order, the expected delivery and a sandbox note,
 * and the Back / "Confirm and place order" buttons. Nothing is really charged. The chosen method is kept
 * by the checkout page, so it is still chosen after going Back and forward.
 */
export default function PaymentStep({ deliveryId, methodId, onMethodChange, onBack, onConfirm }) {
  const { items, promoCode } = useCart();
  const pricing = getPricing(items, promoCode, deliveryId);

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        onConfirm(PAYMENT_METHODS.find((method) => method.id === methodId));
      }}
    >
      {/* ---------- Three payment methods, side by side ---------- */}
      <fieldset className={styles.methods}>
        <legend className={styles.visuallyHidden}>Payment method</legend>
        {PAYMENT_METHODS.map((method) => (
          <label
            key={method.id}
            className={`${styles.method} ${methodId === method.id ? styles.methodSelected : ''}`}
          >
            <input
              type="radio"
              name="payment"
              value={method.id}
              checked={methodId === method.id}
              onChange={() => onMethodChange(method.id)}
              className={styles.visuallyHidden}
            />
            {method.label}
          </label>
        ))}
      </fieldset>

      {/* ---------- Virtual payment address ---------- */}
      <div className={styles.vpa}>
        <p className={styles.vpaLabel}>Virtual Payment Address (VPA)</p>
        <p className={styles.vpaValue}>{VPA}</p>
        <p className={styles.vpaNote}>Simulated transaction: Instant confirmation will be issued</p>
      </div>

      {/* ---------- The figures for this order ---------- */}
      <div className={styles.bill}>
        <dl className={styles.billRows}>
          <div className={styles.billRow}>
            <dt>Subtotal</dt>
            <dd>{formatRupees(pricing.subtotal)}</dd>
          </div>
          <div className={styles.billRow}>
            <dt>Quantity</dt>
            <dd>{pricing.count === 1 ? '1 item' : `${pricing.count} items`}</dd>
          </div>
          <div className={`${styles.billRow} ${styles.billSavings}`}>
            <dt>Savings</dt>
            <dd>{pricing.discount > 0 ? `−${formatRupees(pricing.discount)}` : formatRupees(0)}</dd>
          </div>
          <div className={styles.billRow}>
            <dt>Shipping</dt>
            <dd>{pricing.delivery === 0 ? 'Free' : formatRupees(pricing.delivery)}</dd>
          </div>
          <div className={styles.billRow}>
            <dt>Tax (GST {GST_RATE}%)</dt>
            <dd>{formatRupees(pricing.gst)} included</dd>
          </div>
        </dl>

        <div className={styles.payable}>
          <span>Total Payable</span>
          <span>{formatRupees(pricing.total)}</span>
        </div>

        <p className={styles.expected}>Expected delivery: {EXPECTED_DELIVERY}</p>
        <p className={styles.sandbox}>Secure sandbox payment</p>
      </div>

      {/* ---------- Back on the left, Confirm on the right ---------- */}
      <div className={styles.paymentActions}>
        <button type="button" className={styles.back} onClick={onBack}>
          <ArrowLeftIcon />
          Back
        </button>
        <button type="submit" className={styles.confirm}>
          Confirm and place order
          <span className={styles.tick} aria-hidden="true">
            <CheckIcon size={14} />
          </span>
        </button>
      </div>
    </form>
  );
}
