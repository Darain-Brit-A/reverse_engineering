import { SERVICE_COLUMNS } from './serviceColumnsData';
import styles from './ServiceColumns.module.css';

/**
 * Four columns closed in by a faint line along the top and another along the bottom,
 * with faint vertical lines between the columns.
 */
export default function ServiceColumns() {
  return (
    <section className={styles.section} aria-label="Our promises">
      <ul className={styles.columns}>
        {SERVICE_COLUMNS.map((column) => (
          <li key={column.title} className={styles.column}>
            <h2 className={styles.title}>{column.title}</h2>
            <p className={styles.text}>{column.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
