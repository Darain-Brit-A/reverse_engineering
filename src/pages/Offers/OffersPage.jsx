import OfferCard from '../../components/OfferCard/OfferCard';
import { OFFERS } from './offersData';
import styles from './OffersPage.module.css';

export default function OffersPage() {
  return (
    <section className={styles.page} aria-labelledby="offers-title">
      <header className={styles.intro}>
        <h1 id="offers-title" className={styles.title}>
          Deals &amp; Promotions
        </h1>
        <p className={styles.subtitle}>
          Unlock promotional codes and store discounts on premium electronics.
        </p>
      </header>

      <ul className={styles.grid}>
        {OFFERS.map((offer) => (
          <li key={offer.id}>
            <OfferCard offer={offer} />
          </li>
        ))}
      </ul>
    </section>
  );
}
