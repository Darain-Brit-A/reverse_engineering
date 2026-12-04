import styles from './NewIn.module.css';

/**
 * A single-choice group (CATEGORY, BRAND) shown as a bulleted list.
 * Real radio inputs, so arrow keys and screen readers work; the chosen one turns lavender.
 */
export default function OptionGroup({ legend, name, options, value, onChange }) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.groupLegend}>{legend}</legend>
      <ul className={styles.optionList}>
        {options.map((option) => (
          <li key={option.value}>
            <label className={`${styles.option} ${option.value === value ? styles.optionChecked : ''}`}>
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={option.value === value}
                onChange={() => onChange(option.value)}
                className={styles.radio}
              />
              {option.label}
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
