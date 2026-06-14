// ============================================================================
// Module 2 — SOLUTION. Behavior matters, not exact wording.
// ============================================================================

import { coins } from '../data/coins.js';

const featuredEl = document.querySelector('#featured');
const listEl = document.querySelector('#list');

const formatPrice = (value, currency = 'USD') =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: value < 1 ? 4 : 2,
  }).format(value);

const formatCompact = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value);

const formatPercent = (value) => {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
};

function toDisplayCoin(coin) {
  const {
    name,
    symbol,
    current_price,
    price_change_percentage_24h,
    market_cap,
  } = coin;

  return {
    name,
    symbol: symbol.toUpperCase(),
    price: formatPrice(current_price),
    change: formatPercent(price_change_percentage_24h),
    isUp: price_change_percentage_24h >= 0,
    marketCap: formatCompact(market_cap),
  };
}

const describeCoin = (d) =>
  `${d.name} (${d.symbol}) is trading at ${d.price}, ${d.change} in the last 24h.`;

function renderFeatured(coin) {
  const d = toDisplayCoin(coin);
  const trendClass = d.isUp ? 'up' : 'down';
  featuredEl.innerHTML = `
    <article class="featured__card ${trendClass}">
      <p class="featured__label">Coin of the day</p>
      <h2>${d.name} <span class="muted">${d.symbol}</span></h2>
      <p class="featured__price">${d.price}</p>
      <p class="featured__change">${d.change} · Mkt cap ${d.marketCap}</p>
      <p class="featured__desc">${describeCoin(d)}</p>
    </article>
  `;
}

function renderList(allCoins) {
  let rows = '';
  for (const coin of allCoins) {
    const d = toDisplayCoin(coin);
    rows += `
      <li class="coin-row ${d.isUp ? 'up' : 'down'}">
        <span class="coin-row__name">${d.name} <span class="muted">${d.symbol}</span></span>
        <span class="coin-row__price">${d.price}</span>
        <span class="coin-row__change">${d.change}</span>
      </li>
    `;
  }
  listEl.innerHTML = rows;
}

const [first, ...others] = coins;

renderFeatured(first);
renderList([first, ...others]);
