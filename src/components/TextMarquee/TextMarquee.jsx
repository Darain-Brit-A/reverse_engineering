import { GeminiSparkIcon } from '../Icons/Icons';
import { MARQUEE_ROWS } from './marqueeData';
import styles from './TextMarquee.module.css';

// One run of words, each followed by the sparkle, so repeating the run keeps even spacing.
function Group({ words, hidden }) {
  return (
    <ul className={styles.group} aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <li key={word} className={styles.item}>
          {word}
          <GeminiSparkIcon className={styles.spark} />
        </li>
      ))}
    </ul>
  );
}

/**
 * Rows of text that scroll forever, with a sparkle symbol between every two words. Each row
 * holds the same group twice and slides by exactly one group's width (-50%), so when the
 * animation restarts it looks identical = a seamless loop. A row moves right to left unless its
 * data says `reverse: true`, which makes it move left to right instead.
 */
export default function TextMarquee() {
  return (
    <section className={styles.marquee} aria-label="Highlights">
      {MARQUEE_ROWS.map((row) => (
        <div
          key={row.words[0]}
          className={`${styles.viewport} ${row.muted ? styles.muted : ''}`}
          aria-hidden={row.decorative || undefined}
        >
          <div
            className={`${styles.track} ${row.reverse ? styles.reverse : ''}`}
            style={{ '--marquee-duration': `${row.duration}s` }}
          >
            <Group words={row.words} />
            {/* The copy is only for the loop, so screen readers skip it. */}
            <Group words={row.words} hidden />
          </div>
        </div>
      ))}
    </section>
  );
}
