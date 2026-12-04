import { Link } from 'react-router-dom';
import { CheckIcon } from '../../components/Icons/Icons';
import formatRupees from '../../utils/formatRupees';
import { EXPECTED_DELIVERY } from './paymentData';
import styles from './Checkout.module.css';

/**
 * Shown after "Confirm and place order". A simulated confirmation: no order is sent anywhere and
 * nothing is charged. The cart has been emptied by then, so the details come from `order`.
 */
export default function OrderPlaced({ order }) {
  return (
    <section className={styles.page} aria-labelledby="order-placed-title">
      <div className={styles.placed}>
        <span className={styles.placedIcon} aria-hidden="true">
          <CheckIcon size={28} />
        </span>
        <h1 id="order-placed-title" className={styles.placedTitle}>
          Order placed
        </h1>
        <p className={styles.placedText}>
          Thank you{order.name ? `, ${order.name}` : ''}. This was a simulated payment, so nothing was charged.
          <br />
          Order {order.number} &middot; {formatRupees(order.total)} &middot; {order.method}
          <br />
          Expected delivery: {EXPECTED_DELIVERY}
        </p>
        <Link to="/new-in" className={styles.placedLink}>
          Continue shopping
        </Link>
      </div>
    </section>
  );
}
