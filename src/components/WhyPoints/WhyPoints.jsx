import { WHY_POINTS } from './whyPointsData';
import styles from './WhyPoints.module.css';

/**
 * Sits in the right 3/4 of the page, under the "why nexora" heading: a faint line across
 * the top, and four side-by-side columns hanging from it, separated by faint vertical lines.
 */
export default function WhyPoints() {
  return (
    <section className={styles.points} aria-label="Why nexora highlights">
      <div className={styles.column}>
        <hr className={styles.line} />
        <ol className={styles.list}>
          {WHY_POINTS.map((point, i) => (
            <li key={point.title} className={styles.item}>
              <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={styles.title}>{point.title}</h3>
              <p className={styles.text}>{point.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
