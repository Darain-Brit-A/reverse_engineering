import { useEffect, useRef } from 'react';
import { formatRupees } from '../../pages/PcBuilder/pcBuilderData';
import { SLIDES } from '../HeroCarousel/carouselData';
import { SHOWCASE_ITEMS } from './spotlightData';
import styles from './SpotlightShowcase.module.css';

const gradientFor = (category) => SLIDES.find((slide) => slide.label === category)?.gradient ?? [];

/**
 * A big rounded panel that sticks to the screen while the page scrolls. Inside, a row of
 * product cards starts on the right half of the panel and rolls from right to left as you
 * scroll, until every category has passed. Scrolling and sliding are 1:1: the tall scroll
 * area is exactly as long as the distance the row has to travel.
 *
 * Positions are written straight to the DOM, so scrolling never re-renders React.
 */
export default function SpotlightShowcase() {
  const areaRef = useRef(null);
  const stageRef = useRef(null);
  const panelRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const area = areaRef.current;
    const stage = stageRef.current;
    const panel = panelRef.current;
    const track = trackRef.current;
    let maxShift = 0;
    let frame = 0;

    // How far the row has to travel, and therefore how tall the scroll area must be.
    function measure() {
      maxShift = Math.max(0, track.scrollWidth - panel.clientWidth);
      area.style.height = `${stage.offsetHeight + maxShift}px`;
      update();
    }

    function update() {
      frame = 0;
      // The stage sticks `top` px below the top of the screen (under the navbar).
      const stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      const scrolled = stickyTop - area.getBoundingClientRect().top;
      const shift = Math.min(Math.max(scrolled, 0), maxShift);
      track.style.transform = `translate3d(${-shift}px, 0, 0)`;
    }

    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(panel);
    resizeObserver.observe(track);
    window.addEventListener('scroll', requestUpdate, { passive: true });
    measure();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', requestUpdate);
    };
  }, []);

  return (
    <div ref={areaRef} className={styles.area}>
      <div ref={stageRef} className={styles.stage}>
        <div ref={panelRef} className={styles.panel}>
          {/* Cards are plain links with no tab stop: they repeat the category links above,
              and focusing one off-screen would scroll the clipped panel sideways. */}
          <ul ref={trackRef} className={styles.track}>
            {SHOWCASE_ITEMS.map((product) => {
              const [from, to] = gradientFor(product.category);
              return (
                <li key={product.id} className={styles.item}>
                  <a
                    href="#shop"
                    tabIndex={-1}
                    className={styles.card}
                    data-cursor="view"
                    style={{ '--card-from': from, '--card-to': to }}
                  >
                    <span className={styles.name}>{product.name}</span>
                    <span className={styles.price}>{formatRupees(product.price)}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
