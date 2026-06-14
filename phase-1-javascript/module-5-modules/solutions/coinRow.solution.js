// SOLUTION — src/components/coinRow.js
import { fmtPrice, fmtPct } from '../utils/format.js';

export function coinRow(coin) {
  const trend = coin.price_change_percentage_24h >= 0 ? 'up' : 'down';
  return `
    <li class="coin-row ${trend}">
      <img class="coin-row__icon" src="${coin.image}" alt="" width="24" height="24" />
      <span class="coin-row__name">${coin.name} <span class="muted">${coin.symbol.toUpperCase()}</span></span>
      <span class="coin-row__price">${fmtPrice(coin.current_price)}</span>
      <span class="coin-row__change">${fmtPct(coin.price_change_percentage_24h ?? 0)}</span>
    </li>`;
}
