import styles from './HeroCarousel.module.css';

/** "SCROLL" with a thin line track; a white thumb slides down it every few seconds. */
export default function ScrollCue() {
  return (
    <div className={styles.scrollCue} aria-hidden="true">
      <span className={styles.scrollTrack}>
        <span className={styles.scrollThumb} />
      </span>
      Scroll
    </div>
  );
}
