import { useId } from 'react';
import styles from './Auth.module.css';

/** A label with its input, linked together so clicking the label focuses the field. */
export default function AuthField({ label, ...inputProps }) {
  const id = useId();
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input id={id} className={styles.input} {...inputProps} />
    </div>
  );
}
