import { useEffect, useRef, useState } from 'react';
import styles from './BubbleCursor.module.css';

// Only devices with a real mouse get the custom cursor (not touch screens).
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, select, textarea, label, summary';
// Products opt in with data-cursor="view": the ring fills lavender and shows a label.
// The label defaults to "View" and can be changed per element with data-cursor-label="...";
// data-cursor-size="large" makes the bubble bigger.
const VIEW_SELECTOR = '[data-cursor="view"]';
// How quickly the ring catches up with the pointer each frame (0–1, higher = less lag).
const RING_EASE = 0.18;

/**
 * Site-wide cursor: a small lavender dot exactly on the pointer, and a lavender
 * ring that trails behind it. The ring grows over links and buttons, and over products
 * (data-cursor="view") it becomes a solid lavender bubble with "View" in the middle.
 * Positions are written straight to the DOM, so moving the mouse never re-renders React.
 */
export default function BubbleCursor() {
  const [enabled, setEnabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(FINE_POINTER_QUERY).matches,
  );
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  // Turn on/off if the device changes (e.g. a tablet keyboard with trackpad is attached).
  useEffect(() => {
    const query = window.matchMedia(FINE_POINTER_QUERY);
    const handleChange = (e) => setEnabled(e.matches);
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    const pointer = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let frame = 0;

    document.documentElement.classList.add('has-bubble-cursor');

    function place(element, x, y) {
      element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    }

    function animate() {
      // Without reduced motion the ring eases towards the pointer; with it, the ring jumps.
      const ease = reducedMotion ? 1 : RING_EASE;
      ringPos.x += (pointer.x - ringPos.x) * ease;
      ringPos.y += (pointer.y - ringPos.y) * ease;
      place(ring, ringPos.x, ringPos.y);
      frame = requestAnimationFrame(animate);
    }

    function handleMove(e) {
      if (dot.dataset.visible !== 'true') {
        // First move after entering the window: start the ring at the pointer, not the corner.
        ringPos.x = e.clientX;
        ringPos.y = e.clientY;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      place(dot, pointer.x, pointer.y);
      dot.dataset.visible = 'true';
      ring.dataset.visible = 'true';
    }

    function handleOver(e) {
      const target = e.target instanceof Element ? e.target : null;
      const viewTarget = target?.closest(VIEW_SELECTOR);
      const isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      const mode = viewTarget ? 'view' : isInteractive ? 'hover' : 'default';

      ring.dataset.mode = mode;
      dot.dataset.mode = mode;
      // data-cursor-size="large" makes the bubble bigger (e.g. "ZOOM" on the product photo).
      ring.dataset.size = viewTarget?.dataset.cursorSize ?? '';
      if (viewTarget) labelRef.current.textContent = viewTarget.dataset.cursorLabel || 'View';
    }

    function handleLeaveWindow(e) {
      if (!e.relatedTarget) {
        dot.dataset.visible = 'false';
        ring.dataset.visible = 'false';
      }
    }

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseout', handleLeaveWindow, { passive: true });
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleLeaveWindow);
      document.documentElement.classList.remove('has-bubble-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className={styles.ring} aria-hidden="true">
        <span ref={labelRef} className={styles.label}>
          View
        </span>
      </div>
      <div ref={dotRef} className={styles.dot} aria-hidden="true" />
    </>
  );
}
