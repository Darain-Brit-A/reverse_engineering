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
import formatRupees from '../../utils/formatRupees';
import AddButton from './AddButton';
import styles from './NewIn.module.css';

// Placeholder artwork until real product photos are added: a soft gradient with the category icon.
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

  return (
    <article className={styles.tile}>
      <div className={styles.tileImage}>
        <div className={styles.placeholder} role="img" aria-label={`${product.name} (placeholder image)`}>
          <PlaceholderIcon size={72} strokeWidth="1.2" />
        </div>
        {product.isNew && <span className={styles.newBadge}>NEW</span>}
        {/* Will open the product's specifications page once it exists. */}
        <a href={`#product-${product.id}`} className={styles.heartButton} aria-label={`View ${product.name} details`}>
          <HeartIcon size={16} />
        </a>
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
          <AddButton productName={product.name} />
        </div>
      </div>
    </article>
  );
}
