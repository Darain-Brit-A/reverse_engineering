// Content of the "Simulated Payment" step (step 4 of the checkout). Nothing here is really charged.
export const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI/QR' },
  { id: 'card', label: 'Credit/Debit' },
  { id: 'cod', label: 'Cash on Delivery' },
];

// The virtual payment address shown for the simulated payment.
export const VPA = 'nexora.customer@okhdfcbank';

// Shown as the team wrote it. (The date is fixed text, not worked out from the delivery method.)
export const EXPECTED_DELIVERY = '7th Dec 2026';

// How long "Processing payment…" shows before the payment fails.
export const PROCESSING_MS = 1600;

/*
 * "Confirm and place order" never succeeds: after a moment one of these errors is picked at random,
 * as the team asked, so an order can't be placed. Nothing is charged and the cart is kept.
 */
export const PAYMENT_ERRORS = [
  { code: 'PG-504', title: 'Payment gateway timed out', text: 'The bank took too long to respond.' },
  { code: 'BNK-402', title: 'Payment declined by your bank', text: 'Your bank did not approve this transaction.' },
  { code: 'UPI-U30', title: 'Could not reach the payment server', text: 'The payment network is busy right now.' },
  { code: 'RSK-117', title: 'Transaction held for a security check', text: 'This payment was flagged by our risk system.' },
  { code: 'SES-440', title: 'Payment session expired', text: 'The secure session ended before the payment finished.' },
  { code: 'SRV-503', title: 'Payment service unavailable', text: 'Our payment partner is down for maintenance.' },
];
