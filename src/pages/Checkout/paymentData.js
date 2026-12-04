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
