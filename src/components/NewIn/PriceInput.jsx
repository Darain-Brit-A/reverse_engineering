import { useEffect, useRef } from 'react';
import styles from './NewIn.module.css';

const HOLD_DELAY_MS = 400;
const REPEAT_MS = 60;

/**
 * Grey Min/Max price box with up/down triangles.
 * A click steps by 1; pressing and holding a triangle keeps stepping until released.
 */
export default function PriceInput({ label, value, onChange, onStep }) {
  const timers = useRef({ delay: 0, repeat: 0 });
  const inputRef = useRef(null);

  function stopHolding() {
    clearTimeout(timers.current.delay);
    clearInterval(timers.current.repeat);
  }

  useEffect(() => stopHolding, []);

  function startHolding(delta) {
    stopHolding();
    onStep(delta);
    timers.current.delay = setTimeout(() => {
      timers.current.repeat = setInterval(() => onStep(delta), REPEAT_MS);
    }, HOLD_DELAY_MS);
  }

  function stepperProps(delta) {
    return {
      type: 'button',
      tabIndex: -1,
      onPointerDown: (e) => {
        e.preventDefault();
        inputRef.current.focus(); // the box gets its black outline while stepping
        startHolding(delta);
      },
      onPointerUp: stopHolding,
      onPointerLeave: stopHolding,
      onPointerCancel: stopHolding,
    };
  }

  return (
    <div className={styles.priceBox}>
      <input
        ref={inputRef}
        aria-label={`${label} price`}
        type="text"
        inputMode="numeric"
        placeholder={label}
        value={value}
        onChange={(e) => {
          if (/^-?\d*$/.test(e.target.value)) onChange(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            onStep(e.key === 'ArrowUp' ? 1 : -1);
          }
        }}
        className={styles.priceInput}
      />
      <span className={styles.stepper}>
        <button {...stepperProps(1)} className={styles.stepButton} aria-label={`Increase ${label}`}>
          <span className={styles.triangleUp} />
        </button>
        <button {...stepperProps(-1)} className={styles.stepButton} aria-label={`Decrease ${label}`}>
          <span className={styles.triangleDown} />
        </button>
      </span>
    </div>
  );
}
