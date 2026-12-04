import { useEffect, useRef } from 'react';
import styles from './ScrollRevealText.module.css';

// The reveal starts when the top of the text reaches this fraction of the screen height (from the
// top), and ends when the bottom of the text reaches END_LINE, so the last word is black by the
// time the whole paragraph is comfortably in view.
const START_LINE = 0.9;
const END_LINE = 0.55;
// How many words are partly faded at the same time, so the colour change sweeps smoothly.
const SOFT_EDGE = 4;

/**
 * Text that starts grey and turns black word by word, from the first word to the last, as the
 * page scrolls. Each word reads a `--reveal` value (0 = grey, 1 = black) that is written
 * straight to the DOM on scroll, so scrolling never re-renders React.
 */
export default function ScrollRevealText({ text }) {
  const rootRef = useRef(null);
  const words = text.split(' ');

  useEffect(() => {
    const root = rootRef.current;
    const wordNodes = [...root.querySelectorAll('[data-word]')];
    const count = wordNodes.length;
    let frame = 0;

    function update() {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const viewport = window.innerHeight;
      // 0 when the text's top is on the start line, 1 when its bottom is on the end line.
      const progress = (viewport * START_LINE - rect.top) / (viewport * (START_LINE - END_LINE) + rect.height);

      wordNodes.forEach((node, index) => {
        const reveal = (progress * (count + SOFT_EDGE) - index) / SOFT_EDGE;
        node.style.setProperty('--reveal', String(Math.min(Math.max(reveal, 0), 1)));
      });
    }

    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    update();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [text]);

  return (
    <span ref={rootRef}>
      {words.map((word, index) => (
        <span key={index}>
          <span data-word className={styles.word}>
            {word}
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
