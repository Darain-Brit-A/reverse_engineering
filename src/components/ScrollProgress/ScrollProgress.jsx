import { useEffect, useRef } from 'react';
import styles from './ScrollProgress.module.css';

/**
 * Thin bar at the very top of the navbar that fills from left to right as the
 * page scrolls, revealing a purple → pink → orange gradient.
 * Updates a CSS variable directly instead of React state, so scrolling never re-renders.
 */
export default function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
      barRef.current?.style.setProperty('--scroll-progress', String(progress));
    }

    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    // Page height changes (route changes, images loading) also change the progress.
    const resizeObserver = new ResizeObserver(requestUpdate);
    resizeObserver.observe(document.body);
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    update();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  return <div ref={barRef} className={styles.bar} aria-hidden="true" />;
}
