import { useEffect, useState } from 'react';
import { SLIDES } from './carouselData';
import styles from './HeroCarousel.module.css';

const COUNT = SLIDES.length;

// Renders a headline made of plain strings and `{ italic }` parts.
function Headline({ parts }) {
  return parts.map((part, i) =>
    typeof part === 'string' ? part : <em key={i}>{part.italic}</em>,
  );
}
const ANGLE = 360 / COUNT;
const AUTO_ADVANCE_MS = 3000;

// Wraps any integer into 0..COUNT-1 (works for negatives too).
const wrap = (n) => ((n % COUNT) + COUNT) % COUNT;

/**
 * Home page hero: a column of texts on the left that cycles upward, and a 3D ring
 * of images on the right. Both are driven by one `step` counter, so they always match.
 * `step` keeps counting past 5 (instead of wrapping) so the ring always spins forward.
 */
export default function HeroCarousel() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = wrap(step);

  // Auto-advance every few seconds, unless the user is hovering or focused inside.
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => setStep((s) => s + 1), AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  // Bring slide `index` to the front, spinning the shortest way round.
  function goTo(index) {
    setStep((s) => {
      const diff = wrap(index - s + 3) - 3; // -3..2
      return s + diff;
    });
  }

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="Featured categories"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      {/* Big outlined "nexora" behind everything: transparent inside, lavender edge. */}
      <p className={styles.wordmark} aria-hidden="true">
        nexora
      </p>

      {/* ---------- Left: texts cycling upward ---------- */}
      <div className={styles.textColumn}>
        <ul className={styles.textWheel} aria-live="polite">
          {SLIDES.map((slide, i) => {
            // Position relative to the active text: 0 = centre, 1 = below, -1 = above.
            const offset = wrap(i - active + 2) - 2; // -2..3
            return (
              <li
                key={slide.label}
                className={styles.textItem}
                style={{ '--offset': offset }}
                data-active={offset === 0}
                data-near={Math.abs(offset) === 1}
                aria-hidden={offset !== 0}
              >
                <button
                  type="button"
                  className={styles.textButton}
                  onClick={() => goTo(i)}
                  tabIndex={offset === 0 ? 0 : -1}
                >
                  {slide.headline ? <Headline parts={slide.headline} /> : slide.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* ---------- Right: 3D ring of images ---------- */}
      <div className={styles.stage}>
        {/* Glowing lavender ring on the "floor" under the carousel. */}
        <div className={styles.floorRing} aria-hidden="true" />

        {/* The float wrapper bobs up and down like it's drifting in space; the ring inside spins. */}
        <div className={styles.float}>
          <div className={styles.ring} style={{ '--ring-rotation': `${-step * ANGLE}deg` }}>
            {SLIDES.map((slide, i) => (
              <button
                key={slide.label}
                type="button"
                className={styles.card}
                style={{
                  '--card-angle': `${i * ANGLE}deg`,
                  '--card-from': slide.gradient[0],
                  '--card-to': slide.gradient[1],
                }}
                data-active={i === active}
                data-cursor="view"
                aria-label={`Show ${slide.label}`}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => goTo(i)}
              >
                {slide.image ? (
                  <img src={slide.image} alt="" className={styles.cardImage} />
                ) : (
                  <span className={styles.cardLabel}>{slide.label}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
