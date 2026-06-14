// ----------------------------------------------------------------------------
// components/statsBar.js — renders the stats summary. Another self-contained
// piece of UI that pulls in only the formatters it needs.
// ----------------------------------------------------------------------------

// TODO: ____ import { fmtPct, fmtCompact } from the format utils.
// Copy the import style from coinRow.js. The path from here is '../utils/format.js'.
// (Replace the two stub lines below with one real import, then delete the stubs.)
const fmtPct = (v) => String(v); // stub — remove once you add the import
const fmtCompact = (v) => String(v); // stub — remove once you add the import

// TODO: ____ export this function too.
function statsBar(stats) {
  const { count, totalCap, topGainer } = stats;
  return `
    <div class="stat"><span>Coins</span><strong>${count}</strong></div>
    <div class="stat"><span>Total mkt cap</span><strong>${fmtCompact(totalCap)}</strong></div>
    <div class="stat"><span>Top gainer</span><strong>${
      topGainer
        ? `${topGainer.name} ${fmtPct(topGainer.price_change_percentage_24h)}`
        : '—'
    }</strong></div>`;
}
