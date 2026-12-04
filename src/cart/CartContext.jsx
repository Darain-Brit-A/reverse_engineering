import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import formatRupees from '../utils/formatRupees';
import { readStored, writeStored } from '../utils/storage';
import { PROMO_RULES, getPricing, normalizeCode } from './pricing';

/*
 * The shopping cart, kept in this browser (there is no backend), so it survives a page reload.
 *  - items: [{ id, name, brand, category, price, mrp, detail, quantity }]
 *  - promoCode: the applied promo code, or ''
 */
const CART_KEY = 'nexora-cart';
export const MAX_QUANTITY = 10;

const CartContext = createContext(null);

const clampQuantity = (quantity) => Math.min(Math.max(Math.round(quantity) || 1, 1), MAX_QUANTITY);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = readStored(CART_KEY, null);
    return {
      items: Array.isArray(saved?.items) ? saved.items : [],
      promoCode: typeof saved?.promoCode === 'string' ? saved.promoCode : '',
    };
  });

  useEffect(() => {
    writeStored(CART_KEY, cart);
  }, [cart]);

  // Adds a product, or one more of it if it is already in the cart.
  const addItem = useCallback((product, quantity = 1) => {
    setCart((current) => {
      const existing = current.items.find((item) => item.id === product.id);
      const items = existing
        ? current.items.map((item) =>
            item.id === product.id ? { ...item, quantity: clampQuantity(item.quantity + quantity) } : item,
          )
        : [
            ...current.items,
            {
              id: product.id,
              name: product.name,
              brand: product.brand,
              category: product.category,
              price: product.price,
              mrp: product.mrp,
              detail: product.detail,
              quantity: clampQuantity(quantity),
            },
          ];
      return { ...current, items };
    });
  }, []);

  const setQuantity = useCallback((id, quantity) => {
    setCart((current) => ({
      ...current,
      items: current.items.map((item) => (item.id === id ? { ...item, quantity: clampQuantity(quantity) } : item)),
    }));
  }, []);

  const removeItem = useCallback((id) => {
    setCart((current) => ({ ...current, items: current.items.filter((item) => item.id !== id) }));
  }, []);

  const clearCart = useCallback(() => setCart({ items: [], promoCode: '' }), []);

  /** Tries a promo code. Returns { ok, message } so the summary can say what happened. */
  const applyPromo = useCallback(
    (rawCode) => {
      const code = normalizeCode(rawCode);
      const rule = PROMO_RULES[code];
      if (!code) return { ok: false, message: 'Enter a promo code.' };
      if (!rule) return { ok: false, message: 'That promo code is not valid.' };

      const { subtotal } = getPricing(cart.items, '');
      if (subtotal < rule.minimum) {
        return { ok: false, message: `Add ${formatRupees(rule.minimum - subtotal)} more to use ${code}.` };
      }
      setCart((current) => ({ ...current, promoCode: code }));
      return { ok: true, message: `${code} applied: ${rule.description}.` };
    },
    [cart.items],
  );

  const removePromo = useCallback(() => setCart((current) => ({ ...current, promoCode: '' })), []);

  const value = useMemo(
    () => ({
      items: cart.items,
      promoCode: cart.promoCode,
      count: cart.items.reduce((sum, item) => sum + item.quantity, 0),
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      applyPromo,
      removePromo,
    }),
    [cart, addItem, setQuantity, removeItem, clearCart, applyPromo, removePromo],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside <CartProvider>');
  return context;
}
