import { StarIcon } from '../Icons/Icons';
import styles from './Product.module.css';

const STARS = [1, 2, 3, 4, 5];

/**
 * Five grey stars with yellow ones laid over them, filled as far as the rating goes
 * (e.g. 3 = three yellow and two grey; 4.5 = four and a half yellow).
 */
export default function StarRating({ rating, size = 18 }) {
  return (
    <span className={styles.stars} role="img" aria-label={`Rated ${rating} out of 5`}>
      <span className={styles.starsGrey}>
        {STARS.map((n) => (
          <StarIcon key={n} size={size} />
        ))}
      </span>
      <span className={styles.starsFilled} style={{ width: `${(rating / 5) * 100}%` }}>
        {STARS.map((n) => (
          <StarIcon key={n} size={size} />
        ))}
      </span>
    </span>
  );
}
