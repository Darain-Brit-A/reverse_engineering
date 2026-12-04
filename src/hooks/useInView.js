import { useEffect, useState } from 'react';

/**
 * Returns true while the element with the given id is at least partly visible on screen.
 * Uses IntersectionObserver, so it costs nothing while scrolling.
 */
export default function useInView(elementId) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = document.getElementById(elementId);
    if (!element) return undefined;

    // The -1px bottom margin means an element merely touching the bottom edge
    // (e.g. a footer right below a full-height page) doesn't count as visible yet.
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '0px 0px -1px 0px',
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [elementId]);

  return inView;
}
