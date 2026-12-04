import { useEffect, useState } from 'react';
import { CheckIcon } from '../Icons/Icons';
import styles from './NewIn.module.css';

const LOADING_MS = 900;

// Black "+ Add" button: shows a white spinner for a moment, then turns green with a tick and "Added".
export default function AddButton({ productName }) {
  const [state, setState] = useState('idle');

  useEffect(() => {
    if (state !== 'loading') return undefined;
    const timer = setTimeout(() => setState('added'), LOADING_MS);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <button
      type="button"
      className={`${styles.addButton} ${state === 'added' ? styles.addButtonAdded : ''}`}
      onClick={() => setState((current) => (current === 'idle' ? 'loading' : current))}
      aria-label={state === 'added' ? `${productName} added` : `Add ${productName}`}
      aria-busy={state === 'loading'}
    >
      {state === 'idle' && '+ Add'}
      {state === 'loading' && <span className={styles.spinner} aria-hidden="true" />}
      {state === 'added' && (
        <>
          <CheckIcon size={14} />
          Added
        </>
      )}
    </button>
  );
}
