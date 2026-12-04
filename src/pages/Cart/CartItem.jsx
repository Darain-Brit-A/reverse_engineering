import { MAX_QUANTITY, useCart } from '../../cart/CartContext';
import { SLIDES } from '../../components/HeroCarousel/carouselData';
import { MinusIcon, PlusIcon, TrashIcon } from '../../components/Icons/Icons';
import formatRupees from '../../utils/formatRupees';
import { findProduct } from '../NewIn/newInData';
import styles from './Cart.module.css';

/** One rounded box on the left of the cart: picture, details, quantity, line total and remove. */
export default function CartItem({ item }) {
  const { setQuantity, removeItem } = useCart();
  // The picture is the product's own photo, or the category photo, or a gradient for a PC build.
  const slide = SLIDES.find((candidate) => candidate.label === item.category);
  const photo = findProduct(item.id)?.image ?? slide?.image;

  return (
    <article className={styles.item}>
      <div
        className={styles.picture}
        style={photo ? undefined : { '--picture-from': 'var(--color-lavender)', '--picture-to': '#a78bfa' }}
      >
        {photo && <img src={photo} alt="" className={styles.pictureImage} />}
      </div>

      <div className={styles.info}>
        <p className={styles.brand}>{item.brand}</p>
        <h2 className={styles.name}>{item.name}</h2>
        {item.detail && <p className={styles.detail}>{item.detail}</p>}
        <p className={styles.unitPrice}>{formatRupees(item.price)} each</p>
      </div>

      <div className={styles.controls}>
        <div className={styles.stepper} role="group" aria-label={`Quantity of ${item.name}`}>
          <button
            type="button"
            className={styles.stepperButton}
            aria-label="One less"
            disabled={item.quantity <= 1}
            onClick={() => setQuantity(item.id, item.quantity - 1)}
          >
            <MinusIcon size={14} />
          </button>
          <span className={styles.quantity} aria-live="polite">
            {item.quantity}
          </span>
          <button
            type="button"
            className={styles.stepperButton}
            aria-label="One more"
            disabled={item.quantity >= MAX_QUANTITY}
            onClick={() => setQuantity(item.id, item.quantity + 1)}
          >
            <PlusIcon size={14} />
          </button>
        </div>

        <p className={styles.lineTotal}>{formatRupees(item.price * item.quantity)}</p>

        <button type="button" className={styles.remove} onClick={() => removeItem(item.id)}>
          <TrashIcon size={16} />
          Remove
          <span className={styles.visuallyHidden}> {item.name}</span>
        </button>
      </div>
    </article>
  );
}
