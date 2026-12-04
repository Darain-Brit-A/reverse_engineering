import { OFFERS } from '../pages/Offers/offersData';

/*
 * Price rules for the cart and checkout.
 *
 * Promo codes: the code names come from the Offers page data (`offersData.js`), so a code shown there
 * is always a code that works here. The numbers below match the text of those offers.
 */
const codeOf = (offerId) => OFFERS.find((offer) => offer.id === offerId)?.code;

export const PROMO_RULES = {
  // "Get 10% off on your first order", minimum order ₹5,000.
  [codeOf('launch')]: { type: 'percent', value: 10, minimum: 5000, description: '10% off your first order' },
  // "Get Flat ₹2000 off on orders above ₹50,000".
  [codeOf('flat-2000')]: { type: 'flat', value: 2000, minimum: 50000, description: 'Flat ₹2,000 off' },
};

export const normalizeCode = (code) => code.trim().toUpperCase();

/** The discount a promo code gives on this subtotal (0 if the code is unknown or the minimum isn't reached). */
export function promoDiscount(code, subtotal) {
  const rule = PROMO_RULES[code];
  if (!rule || subtotal < rule.minimum) return 0;
  return rule.type === 'percent' ? Math.round((subtotal * rule.value) / 100) : Math.min(rule.value, subtotal);
}

/*
 * Delivery methods (step 3 of checkout). Express delivery is free on orders over ₹5,000,
 * as in the "Free express delivery over ₹5,000" line on the home page.
 */
export const DELIVERY_METHODS = [
  { id: 'standard', label: 'Standard delivery', note: 'Arrives in 3 to 5 business days', fee: 0 },
  { id: 'express', label: 'Express delivery', note: 'Ships within 24 hours, arrives in 1 to 2 days', fee: 199, freeOver: 5000 },
];

export function deliveryFee(methodId, subtotal) {
  const method = DELIVERY_METHODS.find((item) => item.id === methodId);
  if (!method) return 0;
  return method.freeOver && subtotal >= method.freeOver ? 0 : method.fee;
}

export const GST_RATE = 18;

/** The GST that is already included in an amount (prices on the site include 18% GST). */
export function includedGst(amount) {
  return Math.round((amount * GST_RATE) / (100 + GST_RATE));
}

/** Everything the order summary shows, worked out from the cart items. */
export function getPricing(items, promoCode, deliveryId = 'standard') {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const discount = promoDiscount(promoCode, subtotal);
  const delivery = deliveryFee(deliveryId, subtotal);
  // GST is already inside the prices, so it is shown as a part of the total, not added on top.
  const gst = includedGst(subtotal - discount);
  return { count, subtotal, discount, delivery, gst, total: subtotal - discount + delivery };
}
