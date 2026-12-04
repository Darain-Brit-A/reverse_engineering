import styles from './Product.module.css';

/** "Technical specifications": a two-column list of label and value. */
export default function ProductSpecs({ specs }) {
  return (
    <section className={styles.section} aria-labelledby="specs-title">
      <h2 id="specs-title" className={styles.sectionTitle}>
        Technical specifications
      </h2>
      <dl className={styles.specs}>
        {specs.map(([label, value]) => (
          <div key={label} className={styles.specRow}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
