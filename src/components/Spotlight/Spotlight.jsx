import SectionLabel from '../SectionLabel/SectionLabel';
import { SPOTLIGHT_LABEL, SPOTLIGHT_TITLE } from './spotlightData';
import SpotlightShowcase from './SpotlightShowcase';
import styles from './Spotlight.module.css';

/**
 * "— Spotlight" label on a full-width black background, then the scroll-driven showcase. The headline
 * ("Built to be held") is in the showcase, beside the first cards, and slides away as you scroll.
 */
export default function Spotlight() {
  return (
    <section className={styles.spotlight} aria-labelledby="spotlight-label">
      <div className={styles.inner}>
        <SectionLabel as="h2" id="spotlight-label">
          {SPOTLIGHT_LABEL}
        </SectionLabel>
      </div>

      <SpotlightShowcase title={SPOTLIGHT_TITLE} />
    </section>
  );
}
