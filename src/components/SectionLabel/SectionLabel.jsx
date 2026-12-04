import styles from './SectionLabel.module.css';

/**
 * Small label with a short dash in front, e.g. "— why nexora". It is lavender, or white with
 * `tone="white"` for use on a lavender background. `as` lets a section use a heading tag (h2)
 * when it has no other heading.
 */
export default function SectionLabel({ as: Tag = 'p', id, tone = 'lavender', children }) {
  return (
    <Tag id={id} className={`${styles.label} ${tone === 'white' ? styles.white : ''}`}>
      <span className={styles.dash} aria-hidden="true" />
      {children}
    </Tag>
  );
}
