import {
  AccessoriesIcon,
  HeadphonesIcon,
  HeartIcon,
  LaptopIcon,
  SmartphoneIcon,
  SmartwatchIcon,
  StarIcon,
  TabletIcon,
} from '../Icons/Icons';
import { useWishlist } from '../../wishlist/WishlistContext';
import formatRupees from '../../utils/formatRupees';
import AddButton from './AddButton';
import styles from './NewIn.module.css';

// Placeholder artwork for products without a photo: a soft gradient with the category icon.
const CATEGORY_ICONS = {
  Accessories: AccessoriesIcon,
  Headphones: HeadphonesIcon,
  Laptops: LaptopIcon,
  Smartphones: SmartphoneIcon,
  Smartwatches: SmartwatchIcon,
  Tablets: TabletIcon,
};

export default function ProductTile({ product }) {
  const PlaceholderIcon = CATEGORY_ICONS[product.category] ?? SmartphoneIcon;
  const { has, toggleItem } = useWishlist();
  const saved = has(product.id);

  return (
    <article className={styles.tile}>
      <div className={styles.tileImage}>
        {product.image ? (
          <img src={product.image} alt={product.name} className={styles.photo} loading="lazy" />
        ) : (
          <div className={styles.placeholder} role="img" aria-label={`${product.name} (placeholder image)`}>
            <PlaceholderIcon size={72} strokeWidth="1.2" />
          </div>
        )}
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
        <h3 className={styles.tileName}>{product.name}</h3>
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
