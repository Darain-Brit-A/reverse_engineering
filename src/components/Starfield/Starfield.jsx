import { useMemo } from 'react';
import styles from './Starfield.module.css';

const STAR_COUNT = 140;

// Small seeded random generator, so the stars land in the same places on every render.
function createRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

/** Black "space" background with little twinkling stars. Fills its positioned parent. */
export default function Starfield() {
  const stars = useMemo(() => {
    const random = createRandom(42);
    return Array.from({ length: STAR_COUNT }, (_, i) => ({
      id: i,
      left: `${random() * 100}%`,
      top: `${random() * 100}%`,
      size: `${1 + random() * 2}px`,
      delay: `${random() * 4}s`,
      duration: `${2 + random() * 3}s`,
    }));
  }, []);

  return (
    <div className={styles.starfield} aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className={styles.star}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}
