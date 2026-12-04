import { CheckIcon } from '../Icons/Icons';
import styles from './PcBuilder.module.css';

// One row in the left sidebar: part name, what's chosen, and a green tick once chosen.
export default function PartSlot({ slot, chosen, active, onSelect }) {
  return (
    <button
      type="button"
      className={`${styles.slot} ${active ? styles.slotActive : ''}`}
      aria-current={active ? 'true' : undefined}
      onClick={() => onSelect(slot.id)}
    >
      <span className={styles.slotText}>
        <span className={styles.slotLabel}>{slot.label}</span>
        <span className={styles.slotStatus}>{chosen ? chosen.name : 'Not chosen'}</span>
      </span>
      {chosen && (
        <span className={styles.slotTick}>
          <CheckIcon size={12} />
          <span className={styles.visuallyHidden}>Chosen</span>
        </span>
      )}
    </button>
  );
}
