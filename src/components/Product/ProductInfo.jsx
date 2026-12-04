import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MAX_QUANTITY, useCart } from '../../cart/CartContext';
import { GST_RATE } from '../../cart/pricing';
import formatRupees from '../../utils/formatRupees';
import { CheckIcon, MinusIcon, PlusIcon, ReturnIcon, ShieldIcon, TruckIcon } from '../Icons/Icons';
import StarRating from './StarRating';
import styles from './Product.module.css';

const ADDED_MS = 2200;
// At or below this many units left, availability says "Only N left".
const LOW_STOCK = 10;

const SERVICES = [
  { icon: TruckIcon, title: 'Express shipping', text: 'Delivered in 1–3 days' },
  { icon: ShieldIcon, title: '1 year warranty', text: 'Brand warranty included' },
  { icon: ReturnIcon, title: 'Easy returns', text: '7-day replacement' },
];

/**
 * Right-hand column of the product page: brand, name, rating, price, description, colour,
 * quantity, availability, "Add to cart" / "Buy now", and three small service boxes.
 */
export default function ProductInfo({ product, color, onColorChange }) {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const maxQuantity = Math.min(product.stock, MAX_QUANTITY);
  const lowStock = product.stock <= LOW_STOCK;

  // "Added to cart" shows for a moment, then the button goes back to normal.
  useEffect(() => {
    if (!added) return undefined;
    const timer = setTimeout(() => setAdded(false), ADDED_MS);
    return () => clearTimeout(timer);
  }, [added]);

  // The cart line remembers the chosen colour.
  const addToCart = () => addItem({ ...product, detail: color.name }, quantity);

  return (
    <div className={styles.info}>
      <p className={styles.brand}>{product.brand}</p>
      <h1 className={styles.name}>{product.name}</h1>
      <div className={styles.ratingRow}>
        <StarRating rating={product.rating} />
        <span className={styles.ratingValue}>{product.rating}</span>
        <a href="#reviews" className={styles.reviewCount}>
          ({product.reviews} customer reviews)
        </a>
      </div>

      <hr className={styles.divider} />

      <div className={styles.priceRow}>
        <span className={styles.price}>{formatRupees(product.price)}</span>
        <s className={styles.mrp}>
          <span className={styles.visuallyHidden}>Was </span>
          {formatRupees(product.mrp)}
        </s>
        <span className={styles.gst}>+{GST_RATE}% GST at checkout</span>
      </div>

      <hr className={styles.divider} />

      <p className={styles.description}>{product.description}</p>

      <fieldset className={styles.field}>
        <legend className={styles.fieldLabel}>
          Colour: <span className={styles.fieldValue}>{color.name}</span>
        </legend>
        <div className={styles.swatches}>
          {product.colors.map((option) => (
            <button
              key={option.name}
              type="button"
              className={styles.swatch}
              style={{ '--swatch': option.hex }}
              aria-label={option.name}
              aria-pressed={option.name === color.name}
              onClick={() => onColorChange(option)}
            />
          ))}
        </div>
      </fieldset>

      <div className={styles.buyRow}>
        <div className={styles.field}>
          <span className={styles.fieldLabel} id="quantity-label">
            Quantity
          </span>
          <div className={styles.quantity} role="group" aria-labelledby="quantity-label">
            <button
              type="button"
              aria-label="One less"
              disabled={quantity <= 1}
              onClick={() => setQuantity((value) => value - 1)}
            >
              <MinusIcon size={16} />
            </button>
            <output aria-live="polite">{quantity}</output>
            <button
              type="button"
              aria-label="One more"
              disabled={quantity >= maxQuantity}
              onClick={() => setQuantity((value) => value + 1)}
            >
              <PlusIcon size={16} />
            </button>
          </div>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Availability</span>
          <p className={`${styles.stock} ${lowStock ? styles.stockLow : ''}`}>
            <span className={styles.stockDot} aria-hidden="true" />
            {lowStock ? `Only ${product.stock} left` : 'In stock'}
          </p>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.addToCart} ${added ? styles.addToCartDone : ''}`}
          onClick={() => {
            addToCart();
            setAdded(true);
          }}
        >
          {added ? (
            <>
              <CheckIcon size={18} />
              Added to cart
            </>
          ) : (
            'Add to cart'
          )}
        </button>
        <button
          type="button"
          className={styles.buyNow}
          onClick={() => {
            addToCart();
            navigate('/checkout');
          }}
        >
          Buy now
        </button>
      </div>

      <ul className={styles.services}>
        {SERVICES.map(({ icon: Icon, title, text }) => (
          <li key={title} className={styles.service}>
            <Icon size={20} />
            <span className={styles.serviceTitle}>{title}</span>
            <span className={styles.serviceText}>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
