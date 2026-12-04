import { Link } from 'react-router-dom';
import { HeartIcon, StarIcon } from '../Icons/Icons';
import { useWishlist } from '../../wishlist/WishlistContext';
import formatRupees from '../../utils/formatRupees';
import AddButton from './AddButton';
import styles from './NewIn.module.css';

// The product's detail page.
export const productHref = (product) => `/product/${product.id}`;

export default function ProductTile({ product }) {
  const { has, toggleItem } = useWishlist();
  const saved = has(product.id);

  return (
    <article className={styles.tile}>
      <div className={styles.tileImage}>
        {/* The photo opens the product page. It repeats the name link, so it's skipped by Tab. */}
        <Link to={productHref(product)} className={styles.tileImageLink} tabIndex={-1} data-cursor="view">
          <img src={product.image} alt={product.name} className={styles.tilePhoto} loading="lazy" />
        </Link>
        {product.isNew && <span className={styles.newBadge}>NEW</span>}
        {/* The heart saves the product to the wishlist, or takes it out again. */}
        <button
          type="button"
          className={`${styles.heartButton} ${saved ? styles.heartButtonSaved : ''}`}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          onClick={() => toggleItem(product)}
        >
          <HeartIcon size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className={styles.tileBody}>
        <div className={styles.tileMeta}>
          <span className={styles.tileBrand}>{product.brand}</span>
          <span className={styles.tileRating}>
            <StarIcon className={styles.star} />
            {product.rating}
            <span className={styles.tileReviews}>({product.reviews})</span>
          </span>
        </div>
        <h3 className={styles.tileName}>
          <Link to={productHref(product)} className={styles.tileNameLink}>
            {product.name}
          </Link>
        </h3>
        <div className={styles.tileFooter}>
          <div>
            <p className={styles.tilePrice}>{formatRupees(product.price)}</p>
            <p className={styles.tileMrp}>
              <span className={styles.visuallyHidden}>Was </span>
              <s>{formatRupees(product.mrp)}</s>
            </p>
          </div>
          <AddButton product={product} />
        </div>
      </div>
    </article>
  );
}
