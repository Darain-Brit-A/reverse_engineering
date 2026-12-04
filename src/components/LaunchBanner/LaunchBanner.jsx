import { Link } from 'react-router-dom';
import { OFFERS } from '../../pages/Offers/offersData';
import styles from './LaunchBanner.module.css';

// The banner shows the same launch offer as the Offers page, so the two never disagree.
const LAUNCH_OFFER = OFFERS.find((offer) => offer.id === 'launch');

/** Full-width lavender box under the Spotlight section: "Nexora launch special" and its discount. */
export default function LaunchBanner() {
  return (
    <section className={styles.banner} aria-labelledby="launch-banner-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Nexora launch special</p>
          <h2 id="launch-banner-title" className={styles.title}>
            {LAUNCH_OFFER.description}
          </h2>
        </div>

        <div className={styles.action}>
          <p className={styles.details}>
            Use code <code className={styles.code}>{LAUNCH_OFFER.code}</code> on orders above{' '}
            {LAUNCH_OFFER.minimumOrder}
          </p>
          <Link to="/offers" className={styles.button}>
            See all offers
          </Link>
        </div>
      </div>
    </section>
  );
}
