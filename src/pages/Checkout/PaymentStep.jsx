import { useEffect, useRef, useState } from 'react';
import { useCart } from '../../cart/CartContext';
import { GST_RATE, getPricing } from '../../cart/pricing';
import { ArrowLeftIcon, CheckIcon } from '../../components/Icons/Icons';
import formatRupees from '../../utils/formatRupees';
import { EXPECTED_DELIVERY, PAYMENT_ERRORS, PAYMENT_METHODS, PROCESSING_MS, VPA } from './paymentData';
import styles from './Checkout.module.css';

// A random error, never the same one twice in a row, with a made-up reference number.
function pickError(previous) {
  const choices = PAYMENT_ERRORS.filter((error) => error.code !== previous?.code);
  const error = choices[Math.floor(Math.random() * choices.length)];
  return { ...error, reference: `TXN${Math.floor(10000000 + Math.random() * 90000000)}` };
}

/**
 * Step 4, the inside of the "Simulated Payment" box: three payment methods in a row, the virtual
 * payment address, a box with the figures for the order, the expected delivery and a sandbox note,
 * and the Back / "Confirm and place order" buttons. The chosen method is kept by the checkout page,
 * so it is still chosen after going Back and forward.
 * Confirming always fails: "Processing payment…" for a moment, then a random payment error. Nothing is
 * charged, no order is placed and the cart is kept.
 */
export default function PaymentStep({ deliveryId, methodId, onMethodChange, onBack }) {
  const { items, promoCode } = useCart();
  const pricing = getPricing(items, promoCode, deliveryId);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const timerRef = useRef(null);
  const lastErrorRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function handleConfirm(e) {
    e.preventDefault();
    if (processing) return;
    setProcessing(true);
    setError(null);
    timerRef.current = setTimeout(() => {
      const next = pickError(lastErrorRef.current);
      lastErrorRef.current = next;
      setError(next);
      setProcessing(false);
    }, PROCESSING_MS);
  }

  return (
    <form className={styles.form} onSubmit={handleConfirm} aria-busy={processing}>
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

      {/* ---------- The payment error, read out by screen readers ---------- */}
      <div aria-live="assertive">
        {error && (
          <div className={styles.paymentError} role="alert">
            <p className={styles.paymentErrorTitle}>Payment failed: {error.title}</p>
            <p className={styles.paymentErrorText}>
              {error.text} Your order was not placed and nothing was charged. Please try again later.
            </p>
            <p className={styles.paymentErrorCode}>
              Error {error.code} &middot; Ref {error.reference}
            </p>
          </div>
        )}
      </div>

      {/* ---------- Back on the left, Confirm on the right ---------- */}
      <div className={styles.paymentActions}>
        <button type="button" className={styles.back} onClick={onBack} disabled={processing}>
          <ArrowLeftIcon />
          Back
        </button>
        <button type="submit" className={styles.confirm} disabled={processing}>
          {processing ? 'Processing payment…' : 'Confirm and place order'}
          <span className={styles.tick} aria-hidden="true">
            <CheckIcon size={14} />
          </span>
        </button>
      </div>
    </form>
  );
}
