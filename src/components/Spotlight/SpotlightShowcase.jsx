import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import formatRupees from '../../utils/formatRupees';
import { SLIDES } from '../HeroCarousel/carouselData';
import { SHOWCASE_ITEMS } from './spotlightData';
import styles from './SpotlightShowcase.module.css';

const gradientFor = (category) => SLIDES.find((slide) => slide.label === category)?.gradient ?? [];

// The title has faded away completely after the row has moved this fraction of the title's width.
const TITLE_FADE_FRACTION = 0.6;

/**
 * A big rounded panel that sticks to the screen while the page scrolls. The title ("Built to be
 * held") sits in the left half, beside the first product cards. As you scroll, the whole row slides
 * from right to left, so the title fades and slides away off the left edge and the cards roll
 * past, until every category has been seen. Scrolling and sliding are 1:1: the tall scroll area is
 * exactly as long as the distance the row has to travel.
 *
 * Positions are written straight to the DOM, so scrolling never re-renders React.
 */
export default function SpotlightShowcase({ title }) {
  const areaRef = useRef(null);
  const stageRef = useRef(null);
  const panelRef = useRef(null);
  const trackRef = useRef(null);
  const introRef = useRef(null);

  useEffect(() => {
    const area = areaRef.current;
    const stage = stageRef.current;
    const panel = panelRef.current;
    const track = trackRef.current;
    const intro = introRef.current;
    let maxShift = 0;
    let fadeDistance = 1;
    let frame = 0;

    // How far the row has to travel, and therefore how tall the scroll area must be.
    function measure() {
      maxShift = Math.max(0, track.scrollWidth - panel.clientWidth);
      fadeDistance = Math.max(1, intro.offsetWidth * TITLE_FADE_FRACTION);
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
      // The title fades out as the row starts to move, so it is gone before it leaves the panel.
      intro.style.opacity = String(Math.max(0, 1 - shift / fadeDistance));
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
          <div ref={trackRef} className={styles.track}>
            {/* The title, in the left half, is the first thing in the row, so it slides away with it. */}
            <div ref={introRef} className={styles.intro}>
              <h3 className={styles.title}>{title}</h3>
            </div>

            {/* Cards are plain links with no tab stop: they repeat the category links above,
                and focusing one off-screen would scroll the clipped panel sideways. */}
            <ul className={styles.list}>
              {SHOWCASE_ITEMS.map((product) => {
                const [from, to] = gradientFor(product.category);
                return (
                  <li key={product.id} className={styles.item}>
                    <Link
                      to="/new-in"
                      tabIndex={-1}
                      className={styles.card}
                      data-cursor="view"
                      style={{ '--card-from': from, '--card-to': to }}
                    >
                      {product.image && <img src={product.image} alt="" className={styles.photo} />}
                      <span className={styles.name}>{product.name}</span>
                      <span className={styles.price}>{formatRupees(product.price)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
