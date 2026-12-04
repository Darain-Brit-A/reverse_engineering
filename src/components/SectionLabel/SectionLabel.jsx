import styles from './SectionLabel.module.css';

/**
 * Small lavender label with a short dash in front, e.g. "— why nexora".
 * `as` lets a section use a heading tag (h2) when it has no other heading.
 */
export default function SectionLabel({ as: Tag = 'p', id, children }) {
  return (
    <Tag id={id} className={styles.label}>
      <span className={styles.dash} aria-hidden="true" />
      {children}
    </Tag>
  );
}
