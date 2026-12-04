import { useEffect, useRef, useState } from 'react';
import CarouselWheel from './CarouselWheel';
import HeroCategoryNav from './HeroCategoryNav';
import HeroPanel from './HeroPanel';
import ScrollCue from './ScrollCue';
import { SLIDES } from './carouselData';
import styles from './HeroCarousel.module.css';

const COUNT = SLIDES.length;
const ANGLE = 360 / COUNT;
const AUTO_ADVANCE_MS = 12000;
// Maximum tilt towards the cursor, in degrees.
const TILT_X = 4;
const TILT_Y = 3;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const wrap = (n) => ((n % COUNT) + COUNT) % COUNT;
// Which slide faces the front for a given wheel angle.
const stepFor = (rotation) => Math.round(-rotation / ANGLE);

/**
 * Home hero: info panel on the left, big 3D wheel of category slides on the right.
 * - The wheel turns to a new slide every 12s (paused while hovering or dragging).
 * - Dragging the floor ring turns the wheel; letting go snaps to the nearest slide.
 * - The wheel tilts slightly towards the cursor.
 * - Scrolling down shrinks the wheel away and fades the panel out.
 * Tilt and scroll values are written straight to CSS variables, so they never re-render React.
 */
export default function HeroCarousel() {
  // Wheel angle in degrees. Keeps counting past 360 so the wheel always turns the short way.
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hovering, setHovering] = useState(false);
  const heroRef = useRef(null);
  const active = wrap(stepFor(rotation));

  // Auto-advance. Restarts whenever the slide changes, so every slide gets a full 12s.
  useEffect(() => {
    if (dragging || hovering) return undefined;
    const timer = setTimeout(() => setRotation((r) => -(stepFor(r) + 1) * ANGLE), AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [active, dragging, hovering]);

  // Scroll-out: 0 at the top of the page, 1 once most of the hero has scrolled away.
  useEffect(() => {
    const hero = heroRef.current;
    let frame = 0;
    function update() {
      frame = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.7)));
      hero.style.setProperty('--scroll-p', progress.toFixed(3));
    }
    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  function handlePointerMove(e) {
    if (e.pointerType !== 'mouse' || window.matchMedia(REDUCED_MOTION_QUERY).matches) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1 (left) .. 1 (right)
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1; // -1 (top) .. 1 (bottom)
    heroRef.current.style.setProperty('--tilt-x', `${(x * TILT_Y).toFixed(2)}deg`);
    heroRef.current.style.setProperty('--tilt-y', `${(-y * TILT_X).toFixed(2)}deg`);
  }

  function handlePointerLeave() {
    setHovering(false);
    heroRef.current.style.setProperty('--tilt-x', '0deg');
    heroRef.current.style.setProperty('--tilt-y', '0deg');
  }

  // Turn to slide `index` the shortest way round.
  function goTo(index) {
    setRotation((r) => {
      const step = stepFor(r);
      const diff = wrap(index - step + 3) - 3; // -3..2
      return -(step + diff) * ANGLE;
    });
  }

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      style={{ '--active-color': SLIDES[active].color }}
      aria-roledescription="carousel"
      aria-label="Featured categories"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovering(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Big outlined "nexora" behind everything: transparent inside, lavender edge. */}
      <p className={styles.wordmark} aria-hidden="true">
        nexora
      </p>

      <div className={styles.wheelLayer}>
        <div className={styles.tilt}>
          <CarouselWheel
            slides={SLIDES}
            rotation={rotation}
            active={active}
            onDragStart={() => setDragging(true)}
            onDrag={setRotation}
            onRelease={() => {
              setDragging(false);
              setRotation((r) => -stepFor(r) * ANGLE);
            }}
            onSelect={goTo}
          />
        </div>
      </div>

      <HeroPanel slides={SLIDES} active={active} />

      <div className={styles.bottomBar}>
        <HeroCategoryNav slides={SLIDES} active={active} onSelect={goTo} />
        <ScrollCue />
      </div>
    </section>
  );
}
