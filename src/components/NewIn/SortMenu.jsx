import { useEffect, useId, useRef, useState } from 'react';
import { CheckIcon, FilterIcon } from '../Icons/Icons';
import styles from './NewIn.module.css';

// "Newest First" box: opens a dropdown of sort orders. Closes on choice, outside click, or Escape.
export default function SortMenu({ options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuId = useId();
  const current = options.find((option) => option.id === value);

  useEffect(() => {
    if (!open) return undefined;

    function handlePointerDown(e) {
      if (!rootRef.current.contains(e.target)) setOpen(false);
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={styles.sort}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.sortButton}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <span className={styles.visuallyHidden}>Sort by: </span>
        {current.label}
        <FilterIcon />
      </button>

      <ul id={menuId} className={styles.sortMenu} hidden={!open}>
        {options.map((option) => (
          <li key={option.id}>
            <button
              type="button"
              className={styles.sortOption}
              aria-current={option.id === value ? 'true' : undefined}
              onClick={() => {
                onChange(option.id);
                setOpen(false);
                buttonRef.current.focus();
              }}
            >
              {option.label}
              {option.id === value && <CheckIcon size={14} />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
