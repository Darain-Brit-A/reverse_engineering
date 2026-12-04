import { TagIcon } from '../Icons/Icons';
import CopyCodeButton from './CopyCodeButton';
import styles from './OfferCard.module.css';

export default function OfferCard({ offer }) {
  return (
    <article className={styles.card}>
      <span className={styles.badge}>
        <TagIcon />
        Special Offer
      </span>

      <h2 className={styles.title}>{offer.title}</h2>
      <p className={styles.description}>{offer.description}</p>
      <p className={styles.description}>Minimum Order: {offer.minimumOrder}</p>

      <div className={styles.footer}>
        <code className={styles.code}>{offer.code}</code>
        <CopyCodeButton code={offer.code} />
      </div>
    </article>
  );
}
