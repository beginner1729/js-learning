// ============================================================================
// Module 3 — SOLUTION. Behavior matters, not exact wording.
// ============================================================================

import { coins } from '../data/coins.js';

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

const statsEl = document.querySelector('#stats');
const listEl = document.querySelector('#list');
const emptyEl = document.querySelector('#empty');
const searchEl = document.querySelector('#search');
const sortEl = document.querySelector('#sort');
const filtersEl = document.querySelector('#filters');

const state = {
  query: '',
  filter: 'all',
  sortKey: 'market_cap',
};

function searchCoins(list, query) {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (coin) =>
      coin.name.toLowerCase().includes(q) ||
      coin.symbol.toLowerCase().includes(q),
  );
}

function filterCoins(list, filter) {
  if (filter === 'all') return list;
  if (filter === 'gainers') {
    return list.filter((coin) => coin.price_change_percentage_24h >= 0);
  }
  return list.filter((coin) => coin.price_change_percentage_24h < 0);
}

function sortCoins(list, key) {
  const copy = [...list];
  switch (key) {
    case 'price':
      return copy.sort((a, b) => b.current_price - a.current_price);
    case 'change':
      return copy.sort(
        (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h,
      );
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case 'market_cap':
    default:
      return copy.sort((a, b) => b.market_cap - a.market_cap);
  }
}

function getStats(list) {
  const totalCap = list.reduce((sum, coin) => sum + coin.market_cap, 0);
  const topGainer =
    list.length === 0
      ? null
      : list.reduce((best, coin) =>
          coin.price_change_percentage_24h > best.price_change_percentage_24h
            ? coin
            : best,
        );
  return { count: list.length, totalCap, topGainer };
}

function render() {
  const visible = sortCoins(
    filterCoins(searchCoins(coins, state.query), state.filter),
    state.sortKey,
  );

  const { count, totalCap, topGainer } = getStats(visible);
  statsEl.innerHTML = `
    <div class="stat"><span>Coins</span><strong>${count}</strong></div>
    <div class="stat"><span>Total mkt cap</span><strong>${fmtCompact(totalCap)}</strong></div>
    <div class="stat"><span>Top gainer</span><strong>${
      topGainer
        ? `${topGainer.name} ${fmtPct(topGainer.price_change_percentage_24h)}`
        : '—'
    }</strong></div>
  `;

  const rows = visible
    .map(
      (coin) => `
      <li class="coin-row ${coin.price_change_percentage_24h >= 0 ? 'up' : 'down'}">
        <span class="coin-row__name">${coin.name} <span class="muted">${coin.symbol.toUpperCase()}</span></span>
        <span class="coin-row__price">${fmtPrice(coin.current_price)}</span>
        <span class="coin-row__change">${fmtPct(coin.price_change_percentage_24h)}</span>
      </li>`,
    )
    .join('');
  listEl.innerHTML = rows;

  emptyEl.hidden = visible.length !== 0;
}

searchEl.addEventListener('input', (e) => {
  state.query = e.target.value;
  render();
});

sortEl.addEventListener('change', (e) => {
  state.sortKey = e.target.value;
  render();
});

filtersEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  state.filter = btn.dataset.filter;
  filtersEl
    .querySelectorAll('.chip')
    .forEach((c) => c.classList.remove('is-active'));
  btn.classList.add('is-active');
  render();
});

render();
