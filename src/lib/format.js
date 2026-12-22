// Indian number formatting: 1234567 → ₹12,34,567
export const inr = (n) =>
  '₹' + Math.round(n).toLocaleString('en-IN', { maximumFractionDigits: 0 });

export const pct = (n) => n.toFixed(2) + '%';
