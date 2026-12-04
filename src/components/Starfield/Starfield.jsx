import { useMemo } from 'react';
import styles from './Starfield.module.css';

/*
 * Three layers for a parallax "flying through space" feel: far stars are small and
 * slow, near stars are bigger and faster.
 */
const LAYERS = [
  { count: 70, size: [0.8, 1.4], speed: 'far' },
  { count: 45, size: [1.2, 2], speed: 'mid' },
  { count: 25, size: [1.8, 2.6], speed: 'near' },
];

// Small seeded random generator, so the stars land in the same places on every render.
function createRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function makeStars(random, { count, size: [minSize, maxSize] }) {
  return Array.from({ length: count }, () => ({
    left: `${random() * 100}%`,
    top: random() * 50, // % of the double-height layer (its top half)
    size: `${minSize + random() * (maxSize - minSize)}px`,
    delay: `${random() * 4}s`,
    duration: `${2 + random() * 3}s`,
  }));
}

/**
 * Black "space" background with dim, twinkling stars that drift slowly upward.
 * Each layer is twice as tall as the page, with every star drawn twice (top and bottom
 * half), so sliding the layer up by half loops seamlessly.
 */
export default function Starfield() {
  const layers = useMemo(() => {
    const random = createRandom(42);
    return LAYERS.map((layer) => ({ ...layer, stars: makeStars(random, layer) }));
  }, []);

  return (
    <div className={styles.starfield} aria-hidden="true">
      {layers.map((layer) => (
        <div key={layer.speed} className={`${styles.layer} ${styles[layer.speed]}`}>
          {layer.stars.flatMap((star, i) =>
            [0, 50].map((shift) => (
              <span
                key={`${i}-${shift}`}
                className={styles.star}
                style={{
                  left: star.left,
                  top: `${star.top + shift}%`,
                  width: star.size,
                  height: star.size,
                  animationDelay: star.delay,
                  animationDuration: star.duration,
                }}
              />
            )),
          )}
        </div>
      ))}
    </div>
  );
}
