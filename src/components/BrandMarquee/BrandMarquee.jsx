import SectionLabel from '../SectionLabel/SectionLabel';
import { BRANDS, BRANDS_LABEL, BRANDS_LOOP_SECONDS } from './brandData';
import styles from './BrandMarquee.module.css';

// One run of brand names, each followed by a dot, so repeating the run keeps the spacing even.
function Group({ hidden }) {
  return (
    <ul className={styles.group} aria-hidden={hidden || undefined}>
      {BRANDS.map((brand) => (
        <li key={brand} className={styles.item}>
          <span className={styles.brand}>{brand}</span>
          <span className={styles.dot} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

/**
 * A band closed in by a line on the top and one on the bottom: a "— Authorized partner" label,
 * then big outlined brand names scrolling from right to left, with a dot between every two brands.
 * The track holds the same group twice and slides left by one group's width (-50%), so the
 * loop restarts without a visible jump.
 */
export default function BrandMarquee() {
  return (
    <section className={styles.band} aria-labelledby="partners-label">
      <div className={styles.inner}>
        <SectionLabel as="h2" id="partners-label">
          {BRANDS_LABEL}
        </SectionLabel>
      </div>

      <div className={styles.viewport}>
        <div className={styles.track} style={{ '--brand-loop': `${BRANDS_LOOP_SECONDS}s` }}>
          <Group />
          {/* The copy is only for the loop, so screen readers skip it. */}
          <Group hidden />
        </div>
      </div>
    </section>
  );
}
