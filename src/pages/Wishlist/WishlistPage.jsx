import { Link } from 'react-router-dom';
import { useCart } from '../../cart/CartContext';
import { SLIDES } from '../../components/HeroCarousel/carouselData';
import { CartIcon, TrashIcon } from '../../components/Icons/Icons';
import { useWishlist } from '../../wishlist/WishlistContext';
import formatRupees from '../../utils/formatRupees';
import { findProduct } from '../NewIn/newInData';
import cart from '../Cart/Cart.module.css';
import styles from './Wishlist.module.css';

/** One rounded box on the left, laid out like an item in the cart: picture, details, price, and two buttons. */
function WishlistItem({ item, onMoveToCart, onRemove }) {
  // The picture is the product's own photo, or the category photo.
  const slide = SLIDES.find((candidate) => candidate.label === item.category);
  const photo = findProduct(item.id)?.image ?? slide?.image;

  return (
    <article className={cart.item}>
      <div className={cart.picture}>{photo && <img src={photo} alt="" className={cart.pictureImage} />}</div>

      <div className={cart.info}>
        <p className={cart.brand}>{item.brand}</p>
        <h2 className={cart.name}>{item.name}</h2>
        <p className={cart.unitPrice}>{item.category}</p>
      </div>

      <div className={cart.controls}>
        <p className={cart.lineTotal}>{formatRupees(item.price)}</p>
        <button type="button" className={styles.moveButton} onClick={() => onMoveToCart(item)}>
          <CartIcon size={16} />
          Move to cart
          <span className={cart.visuallyHidden}> {item.name}</span>
        </button>
        <button type="button" className={cart.remove} onClick={() => onRemove(item.id)}>
          <TrashIcon size={16} />
          Remove
          <span className={cart.visuallyHidden}> {item.name}</span>
        </button>
      </div>
    </article>
  );
}

/**
 * /wishlist: the products you saved with the heart, in boxes on the left like the cart, and a
 * summary box on the right. With nothing saved, it shows an empty message and a link to the shop.
 */
export default function WishlistPage() {
  const { items, count, removeItem, clearWishlist } = useWishlist();
  const { addItem } = useCart();
  const total = items.reduce((sum, item) => sum + item.price, 0);

  // Moves one product from the wishlist into the cart.
  function moveToCart(item) {
    addItem(item);
    removeItem(item.id);
  }

  function moveAllToCart() {
    items.forEach((item) => addItem(item));
    clearWishlist();
  }

  if (count === 0) {
    return (
      <section className={cart.page} aria-labelledby="wishlist-title">
        <h1 id="wishlist-title" className={cart.title}>
          Your wishlist
        </h1>
        <div className={cart.empty}>
          <p className={cart.emptyTitle}>Your wishlist is empty</p>
          <p className={cart.emptyText}>Tap the heart on a product to save it here for later.</p>
          <Link to="/new-in" className={cart.primaryLink}>
            Browse new arrivals
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={cart.page} aria-labelledby="wishlist-title">
      <h1 id="wishlist-title" className={cart.title}>
        Your wishlist <span className={cart.count}>{count === 1 ? '1 item' : `${count} items`}</span>
      </h1>

      <div className={cart.layout}>
        <ul className={cart.list}>
          {items.map((item) => (
            <li key={item.id}>
              <WishlistItem item={item} onMoveToCart={moveToCart} onRemove={removeItem} />
            </li>
          ))}
        </ul>

        <aside className={styles.summary} aria-labelledby="wishlist-summary-title">
          <h2 id="wishlist-summary-title" className={styles.summaryTitle}>
            Wishlist summary
          </h2>
          <dl className={styles.rows}>
            <div className={styles.row}>
              <dt>Saved items</dt>
              <dd>{count}</dd>
            </div>
            <div className={`${styles.row} ${styles.total}`}>
              <dt>Total value</dt>
              <dd>{formatRupees(total)}</dd>
            </div>
          </dl>
          <button type="button" className={styles.moveAll} onClick={moveAllToCart}>
            Move all to cart
          </button>
          <Link to="/new-in" className={styles.keepShopping}>
            Keep shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}
