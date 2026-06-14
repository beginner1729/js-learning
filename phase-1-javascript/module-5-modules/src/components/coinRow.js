// ----------------------------------------------------------------------------
// components/coinRow.js — knows how ONE coin looks as HTML. A "component" owns
// a piece of UI. Note it IMPORTS its formatting from utils rather than
// redefining it — modules let us share code instead of copy-pasting.
// ----------------------------------------------------------------------------

// This import is written for you — study the syntax, you'll write the next one.
import { fmtPrice, fmtPct } from '../utils/format.js';

// TODO: ____ export this function so main.js can build the list with it.
function coinRow(coin) {
  const trend = coin.price_change_percentage_24h >= 0 ? 'up' : 'down';
  return `
    <li class="coin-row ${trend}">
      <img class="coin-row__icon" src="${coin.image}" alt="" width="24" height="24" />
      <span class="coin-row__name">${coin.name} <span class="muted">${coin.symbol.toUpperCase()}</span></span>
      <span class="coin-row__price">${fmtPrice(coin.current_price)}</span>
      <span class="coin-row__change">${fmtPct(coin.price_change_percentage_24h ?? 0)}</span>
    </li>`;
}
