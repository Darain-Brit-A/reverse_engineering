import { PROMO_RULES } from '../../cart/pricing';
import { OFFERS } from '../../pages/Offers/offersData';
import formatRupees from '../../utils/formatRupees';
import styles from './OrderSummary.module.css';

/**
 * The codes from the Offers page, listed under the promo field so they can be applied with one click.
 * A code whose minimum order isn't reached yet says how much more is needed, and can't be applied.
 */
export default function AvailableOffers({ subtotal, onApply }) {
  return (
    <div className={styles.offers}>
      <p className={styles.offersTitle}>Available offers</p>
      <ul className={styles.offerList}>
        {OFFERS.map((offer) => {
          const short = PROMO_RULES[offer.code].minimum - subtotal;
          return (
            <li key={offer.id} className={styles.offer}>
              <span className={styles.offerText}>
                <code className={styles.offerCode}>{offer.code}</code>
                <span className={styles.offerNote}>
                  {short > 0 ? `Add ${formatRupees(short)} more to use this` : offer.description}
                </span>
              </span>
              <button
                type="button"
                className={styles.offerApply}
                disabled={short > 0}
                aria-label={`Apply ${offer.code}`}
                onClick={() => onApply(offer.code)}
              >
                Apply
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
