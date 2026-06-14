// SOLUTION — src/utils/format.js (each helper exported)
export const fmtPrice = (v) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: v < 1 ? 4 : 2,
  }).format(v);

export const fmtPct = (v) => `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`;

export const fmtCompact = (v) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(v);
