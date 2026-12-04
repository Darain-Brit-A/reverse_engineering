import SectionLabel from '../SectionLabel/SectionLabel';
import styles from './Departments.module.css';

/** "— The departments": the label sits in the left quarter; the content for the right 3/4 comes later. */
export default function Departments() {
  return (
    <section className={styles.departments} aria-labelledby="departments-label">
      <div id="departments-label">
        <SectionLabel as="h2">The departments</SectionLabel>
      </div>
    </section>
  );
}
