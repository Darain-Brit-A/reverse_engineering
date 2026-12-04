import { WHY_NEXORA_HEADING, WHY_NEXORA_LABEL } from './whyNexoraData';
import styles from './WhyNexora.module.css';

/**
 * Left quarter: a small lavender "— why nexora" label.
 * Right three quarters: a big heading of about four lines.
 */
export default function WhyNexora() {
  return (
    <section className={styles.why} aria-labelledby="why-nexora-heading">
      <p className={styles.label}>
        <span className={styles.dash} aria-hidden="true" />
        {WHY_NEXORA_LABEL}
      </p>
      <h2 id="why-nexora-heading" className={styles.heading}>
        {WHY_NEXORA_HEADING}
      </h2>
    </section>
  );
}
