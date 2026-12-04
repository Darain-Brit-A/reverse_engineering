// ₹ with Indian digit grouping, e.g. 134900 → "₹1,34,900".
export default function formatRupees(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}
