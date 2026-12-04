import { useEffect, useState } from 'react';

/**
 * Returns true once the page has been scrolled down by more than `threshold` pixels.
 * Only re-renders when the answer changes, not on every scroll event.
 */
export default function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > threshold);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      setScrolled(window.scrollY > threshold);
    }
    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
    };
  }, [threshold]);

  return scrolled;
}
