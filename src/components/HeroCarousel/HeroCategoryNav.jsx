import styles from './HeroCarousel.module.css';

const pad = (n) => String(n).padStart(2, '0');

/**
 * Bar along the bottom of the hero: one item per category ("01 Smartphones" ... "06 Accessories").
 * Grey by default; the slide the wheel is showing gets a line in its colour and bold white text.
 * Clicking an item turns the wheel to that slide.
 */
export default function HeroCategoryNav({ slides, active, onSelect }) {
  return (
    <nav className={styles.catNav} aria-label="Carousel categories">
      <ol className={styles.catList}>
        {slides.map((slide, i) => (
          <li key={slide.label}>
            <button
              type="button"
              className={styles.catItem}
              style={{ '--slide-color': slide.color }}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => onSelect(i)}
            >
              <span className={styles.catNumber}>{pad(i + 1)}</span>
              {slide.label}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
