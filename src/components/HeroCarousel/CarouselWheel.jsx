import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PointerIcon } from '../Icons/Icons';
import { shopHref } from './carouselData';
import styles from './HeroCarousel.module.css';

// Degrees the wheel turns per pixel of horizontal drag on the ring.
const DRAG_DEG_PER_PX = 0.22;

const wrapIndex = (n, count) => ((n % count) + count) % count;

/**
 * The big 3D wheel: slides stand around a circle, with a glowing ring on the floor.
 * `rotation` (degrees) is owned by the parent; dragging the ring calls `onDrag` with the
 * live angle and `onRelease` when the pointer lets go (the parent snaps to a slide).
 * Clicking a slide opens the shop filtered to that category.
 */
export default function CarouselWheel({ slides, rotation, active, onDragStart, onDrag, onRelease, onSelect }) {
  const angle = 360 / slides.length;
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ startX: 0, startRotation: 0 });

  function handlePointerDown(e) {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { startX: e.clientX, startRotation: rotation };
    setDragging(true);
    onDragStart();
  }

  function handlePointerMove(e) {
    if (!dragging) return;
    onDrag(drag.current.startRotation + (e.clientX - drag.current.startX) * DRAG_DEG_PER_PX);
  }

  function handlePointerUp() {
    if (!dragging) return;
    setDragging(false);
    onRelease();
  }

  function handleKeyDown(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      onSelect(wrapIndex(active + 1, slides.length));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      onSelect(wrapIndex(active - 1, slides.length));
    }
  }

  return (
    <div className={styles.wheel} data-dragging={dragging}>
      {/* Coloured light rising from the centre of the ring, in the active slide's colour. */}
      <div className={styles.floorGlow} aria-hidden="true" />
      <div className={styles.beam} aria-hidden="true" />

      {/* The big ring on the floor. Drag it (or use the arrow keys) to turn the wheel. */}
      <div
        className={styles.floorRing}
        role="slider"
        tabIndex={0}
        aria-label="Drag the ring to browse categories"
        aria-valuemin={1}
        aria-valuemax={slides.length}
        aria-valuenow={active + 1}
        aria-valuetext={slides[active].label}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
      />

      <div className={styles.float}>
        <div className={styles.ring} style={{ '--ring-rotation': `${rotation}deg` }}>
          {slides.map((slide, i) => {
            // -3..2 slots away from the active slide; the one directly opposite (±3) is hidden.
            const offset = wrapIndex(i - active + 3, slides.length) - 3;
            return (
              // Opens the shop with this category filtered. Kept out of the tab order: the
              // panel's "Shop ..." button is the keyboard route to the same page.
              <Link
                key={slide.label}
                to={shopHref(slide)}
                className={styles.card}
                style={{ '--card-angle': `${i * angle}deg`, '--slide-color': slide.color }}
                data-active={i === active}
                data-far={Math.abs(offset) === 2}
                data-hidden={Math.abs(offset) === 3}
                data-cursor="view"
                aria-label={`Shop ${slide.label}`}
                tabIndex={-1}
                draggable="false"
              >
                <img src={slide.image} alt="" className={styles.cardImage} draggable="false" />
                <span className={styles.cardLabel}>{slide.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <p className={styles.dragHint} aria-hidden="true">
        <PointerIcon size={16} />
        Drag the ring
      </p>
    </div>
  );
}
