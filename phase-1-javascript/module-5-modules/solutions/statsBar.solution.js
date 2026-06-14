// SOLUTION — src/components/statsBar.js
import { fmtPct, fmtCompact } from '../utils/format.js';

export function statsBar(stats) {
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
