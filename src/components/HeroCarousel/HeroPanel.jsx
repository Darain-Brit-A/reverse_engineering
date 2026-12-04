import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../Icons/Icons';
import { shopHref } from './carouselData';
import styles from './HeroCarousel.module.css';

// Renders title parts: plain strings, and `{ italic }` parts in italics.
function TitleLine({ parts }) {
  return parts.map((part, i) => (typeof part === 'string' ? part : <em key={i}>{part.italic}</em>));
}

const pad = (n) => String(n).padStart(2, '0');

/**
 * Left panel: one text block per slide, stacked; only the active one is shown.
 * The blocks cross-fade when the slide changes.
 */
export default function HeroPanel({ slides, active }) {
  return (
    <div className={styles.panel}>
      {slides.map((slide, i) => {
        const isActive = i === active;
        return (
          <div
            key={slide.label}
            className={styles.panelBlock}
            data-active={isActive}
            aria-hidden={!isActive}
            inert={isActive ? undefined : ''}
            style={{ '--slide-color': slide.color }}
          >
            <p className={styles.panelEyebrow}>
              <span className={styles.panelIndex}>
                {pad(i + 1)}/{pad(slides.length)}
              </span>
              <span className={styles.panelLabel}>{slide.label}</span>
            </p>
            <h2 className={styles.panelTitle}>
              {slide.title.map((line, lineIndex) => (
                <span key={lineIndex} className={styles.panelTitleLine}>
                  <TitleLine parts={line} />
                </span>
              ))}
            </h2>
            <p className={styles.panelText}>{slide.description}</p>
            <div className={styles.panelActions}>
              <Link to={shopHref(slide)} className={styles.panelCta}>
                {slide.cta}
                <ArrowRightIcon size={16} className={styles.panelCtaArrow} />
              </Link>
              <Link to="/new-in" className={styles.panelBrowse}>
                Browse all {slides.length} categories
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
