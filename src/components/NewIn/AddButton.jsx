import { useEffect, useState } from 'react';
import { useCart } from '../../cart/CartContext';
import { CheckIcon } from '../Icons/Icons';
import styles from './NewIn.module.css';

const LOADING_MS = 900;

// Black "+ Add" button: adds the product to the cart, shows a white spinner for a moment, then turns
// green with a tick and "Added". It shows "Added" whenever the product is in the cart, and goes back
// to "+ Add" if the product is removed from the cart.
export default function AddButton({ product }) {
  const { items, addItem } = useCart();
  const inCart = items.some((item) => item.id === product.id);
  const productName = product.name;
  const [state, setState] = useState(inCart ? 'added' : 'idle');

  useEffect(() => {
    if (state !== 'loading') return undefined;
    const timer = setTimeout(() => setState('added'), LOADING_MS);
    return () => clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    if (state === 'added' && !inCart) setState('idle');
  }, [state, inCart]);

  function handleClick() {
    if (state !== 'idle') return;
    addItem(product);
    setState('loading');
  }

  return (
    <button
      type="button"
      className={`${styles.addButton} ${state === 'added' ? styles.addButtonAdded : ''}`}
      onClick={handleClick}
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
