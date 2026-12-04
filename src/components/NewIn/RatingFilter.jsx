import { CheckIcon } from '../Icons/Icons';
import styles from './NewIn.module.css';

/**
 * CUSTOMER RATING: "4 Stars & Above" etc. Grey on hover; the chosen one turns lavender
 * with white text and a white tick. Clicking the chosen one again clears it.
 */
export default function RatingFilter({ ratings, value, onChange }) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.groupLegend}>Customer rating</legend>
      <ul className={styles.ratingList}>
        {ratings.map((stars) => {
          const selected = stars === value;
          return (
            <li key={stars}>
              <button
                type="button"
                className={`${styles.ratingOption} ${selected ? styles.ratingSelected : ''}`}
                aria-pressed={selected}
                onClick={() => onChange(selected ? null : stars)}
              >
                {stars} Stars &amp; Above
                {selected && <CheckIcon size={14} />}
              </button>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
