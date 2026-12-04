import { CheckIcon } from '../../components/Icons/Icons';
import styles from './Checkout.module.css';

// The four circles across the top of the checkout. The 4th step's name is still to come.
export const STEPS = [
  { number: 1, label: 'Customer details' },
  { number: 2, label: 'Shipping address' },
  { number: 3, label: 'Delivery method' },
  { number: 4, label: 'Step 4' },
];

/**
 * Four numbered circles joined by lines. The current step is outlined in lavender, finished steps
 * are solid lavender with a tick (and can be clicked to go back), later steps are grey.
 */
export default function Stepper({ current, onSelect }) {
  return (
    <ol className={styles.stepper} aria-label="Checkout steps">
      {STEPS.map((step) => {
        const done = step.number < current;
        const isCurrent = step.number === current;
        const circle = done ? <CheckIcon size={18} /> : step.number;

        return (
          <li key={step.number} className={styles.step} data-done={done} aria-current={isCurrent ? 'step' : undefined}>
            {done ? (
              <button
                type="button"
                className={`${styles.circle} ${styles.circleDone}`}
                onClick={() => onSelect(step.number)}
                aria-label={`Step ${step.number}, ${step.label}, done. Go back to it.`}
              >
                {circle}
              </button>
            ) : (
              <span
                className={`${styles.circle} ${isCurrent ? styles.circleCurrent : ''}`}
                aria-label={`Step ${step.number}, ${step.label}${isCurrent ? ', current' : ''}`}
              >
                <span aria-hidden="true">{circle}</span>
              </span>
            )}
            <span className={styles.stepLabel} aria-hidden="true">
              {step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
