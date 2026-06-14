// ----------------------------------------------------------------------------
// utils/format.js — pure formatting helpers. No DOM, no network. Just data in,
// strings out. "utils" = small, reusable, dependency-free helpers.
// ----------------------------------------------------------------------------

// TODO: ____ add `export` in front of each of these three so other modules can
// import them. A NAMED export looks like:  export const fmtPrice = ...
// (Add the keyword to all three below.)

const fmtPrice = (v) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: v < 1 ? 4 : 2,
  }).format(v);

const fmtPct = (v) => `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`;

const fmtCompact = (v) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(v);
