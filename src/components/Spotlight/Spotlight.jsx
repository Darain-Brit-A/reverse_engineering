import SectionLabel from '../SectionLabel/SectionLabel';
import { SPOTLIGHT_LABEL, SPOTLIGHT_TITLE } from './spotlightData';
import SpotlightShowcase from './SpotlightShowcase';
import styles from './Spotlight.module.css';

/**
 * "— Spotlight" label and a big headline on a full-width black background, followed by a
 * scroll-driven showcase where product cards roll from right to left.
 */
export default function Spotlight() {
  return (
    <section className={styles.spotlight} aria-labelledby="spotlight-label">
      <div className={styles.inner}>
        <SectionLabel as="h2" id="spotlight-label">
          {SPOTLIGHT_LABEL}
        </SectionLabel>
        <h3 className={styles.title}>{SPOTLIGHT_TITLE}</h3>
      </div>

      <SpotlightShowcase />
    </section>
  );
}
