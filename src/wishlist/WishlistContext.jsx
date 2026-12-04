import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readStored, writeStored } from '../utils/storage';

/*
 * The wishlist, kept in this browser (there is no backend), so it survives a page reload.
 * items: [{ id, name, brand, category, price, mrp }]
 */
const WISHLIST_KEY = 'nexora-wishlist';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = readStored(WISHLIST_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  useEffect(() => {
    writeStored(WISHLIST_KEY, items);
  }, [items]);

  // Saves a product, or takes it out again if it is already saved (what the heart does).
  const toggleItem = useCallback((product) => {
    setItems((current) =>
      current.some((item) => item.id === product.id)
        ? current.filter((item) => item.id !== product.id)
        : [
            ...current,
            {
              id: product.id,
              name: product.name,
              brand: product.brand,
              category: product.category,
              price: product.price,
              mrp: product.mrp,
            },
          ],
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clearWishlist = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      has: (id) => items.some((item) => item.id === id),
      toggleItem,
      removeItem,
      clearWishlist,
    }),
    [items, toggleItem, removeItem, clearWishlist],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used inside <WishlistProvider>');
  return context;
}
