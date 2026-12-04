import { Link } from 'react-router-dom';
import { useCart } from '../../cart/CartContext';
import OrderSummary from '../../components/OrderSummary/OrderSummary';
import CartItem from './CartItem';
import styles from './Cart.module.css';

/**
 * /cart: the items you added in boxes on the left, and the order summary (with a promo code field
 * and "Proceed to checkout") in the tall box on the right.
 */
export default function CartPage() {
  const { items, count } = useCart();

  if (items.length === 0) {
    return (
      <section className={styles.page} aria-labelledby="cart-title">
        <h1 id="cart-title" className={styles.title}>
          Your cart
        </h1>
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>Your cart is empty</p>
          <p className={styles.emptyText}>Add a few devices and they will show up here.</p>
          <Link to="/new-in" className={styles.primaryLink}>
            Browse new arrivals
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.page} aria-labelledby="cart-title">
      <h1 id="cart-title" className={styles.title}>
        Your cart <span className={styles.count}>{count === 1 ? '1 item' : `${count} items`}</span>
      </h1>

      <div className={styles.layout}>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id}>
              <CartItem item={item} />
            </li>
          ))}
        </ul>

        <OrderSummary>
          <Link to="/checkout" className={styles.checkout}>
            Proceed to checkout
          </Link>
        </OrderSummary>
      </div>
    </section>
  );
}
