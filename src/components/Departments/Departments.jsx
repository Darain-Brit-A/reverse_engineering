import DepartmentGrid from '../DepartmentGrid/DepartmentGrid';
import SectionLabel from '../SectionLabel/SectionLabel';
import { DEPARTMENTS_INTRO, DEPARTMENTS_LABEL, DEPARTMENTS_TITLE } from './departmentsData';
import styles from './Departments.module.css';

/**
 * "— The departments" label, then a row with a big title on the left and a short
 * paragraph on the right, then the grid of six department boxes.
 */
export default function Departments() {
  return (
    <section className={styles.departments} aria-labelledby="departments-label">
      <SectionLabel as="h2" id="departments-label">
        {DEPARTMENTS_LABEL}
      </SectionLabel>

      <div className={styles.intro}>
        <h3 className={styles.title}>
          {DEPARTMENTS_TITLE.map((line) => (
            <span key={line} className={styles.titleLine}>
              {line}
            </span>
          ))}
        </h3>
        <p className={styles.lead}>{DEPARTMENTS_INTRO}</p>
      </div>

      <DepartmentGrid />
    </section>
  );
}
