import { Link } from 'react-router-dom';
import SectionLabel from '../SectionLabel/SectionLabel';
import { brandLink } from '../Navbar/navData';
import { BRANDS, BRANDS_LABEL, BRANDS_LOOP_SECONDS } from './brandData';
import styles from './BrandMarquee.module.css';

// How many times the run of brands is repeated in the track. It must be even: the track slides left
// by half its width, which is then a whole number of runs. With only five brands one run can be
// narrower than a wide screen, so there are four runs: half of the track (two runs) is always wide enough.
const COPIES = 4;

// One run of brand names, each a link to the shop showing only that brand, and followed by a dot, so repeating the run keeps
// the spacing even. The repeated runs are only for the loop, so they are hidden from screen readers
// and keyboard users (their links have no tab stop).
function Group({ hidden }) {
  return (
    <ul className={styles.group} aria-hidden={hidden || undefined}>
      {BRANDS.map((brand) => (
        <li key={brand} className={styles.item}>
          <Link
            to={brandLink(brand)}
            className={styles.brandLink}
            tabIndex={hidden ? -1 : undefined}
            aria-label={`Shop ${brand}`}
          >
            <span className={styles.brand} aria-hidden="true">
              {brand}
            </span>
          </Link>
          <span className={styles.dot} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

/**
 * A band closed in by a line on the top and one on the bottom: a "— Authorized partner" label,
 * then big brand names with a black border scrolling from right to left, with a dot between every two
 * brands. A name fills in black when the mouse is over it.
 * Each brand is a link to the shop, and the row pauses while the mouse is over it (or a brand has
 * focus), so a moving name is easy to click. The track holds the same group several times and slides
 * left by half its width (-50%), so the loop restarts without a visible jump.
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
          {Array.from({ length: COPIES - 1 }, (_, index) => (
            <Group key={index} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
