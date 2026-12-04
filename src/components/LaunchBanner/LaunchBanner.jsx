import { Link } from 'react-router-dom';
import { OFFERS } from '../../pages/Offers/offersData';
import SectionLabel from '../SectionLabel/SectionLabel';
import styles from './LaunchBanner.module.css';

// The banner shows the same launch offer as the Offers page, so the two never disagree.
const LAUNCH_OFFER = OFFERS.find((offer) => offer.id === 'launch');

/**
 * A lavender box with rounded edges in the middle of the page, under the Spotlight section:
 * the label "— nexora launch special" (written as the team typed it) and the discount.
 */
export default function LaunchBanner() {
  return (
    <section className={styles.band} aria-labelledby="launch-banner-title">
      <div className={styles.box}>
        <div className={styles.copy}>
          <SectionLabel tone="white">nexora launch special</SectionLabel>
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
