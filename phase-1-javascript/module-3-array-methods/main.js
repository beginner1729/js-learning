// ============================================================================
// Module 3 — Array Methods: CryptoDash search / filter / sort / stats
// ----------------------------------------------------------------------------
// These five methods — map, filter, find, sort, reduce — are the backbone of
// every data UI you'll ever write. React leans on them constantly. Master them
// here on real-ish data. Fill every `// TODO: ____`.
// ============================================================================

import { coins } from './data/coins.js';

// --- Formatters (provided — focus your energy on the array methods) ---------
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

// --- DOM refs ---------------------------------------------------------------
const statsEl = document.querySelector('#stats');
const listEl = document.querySelector('#list');
const emptyEl = document.querySelector('#empty');
const searchEl = document.querySelector('#search');
const sortEl = document.querySelector('#sort');
const filtersEl = document.querySelector('#filters');

// --- UI state ---------------------------------------------------------------
const state = {
  query: '',
  filter: 'all', // 'all' | 'gainers' | 'losers'
  sortKey: 'market_cap', // 'market_cap' | 'price' | 'change' | 'name'
};

// ============================================================================
// PURE data functions — each takes data + options and returns NEW data.
// They never touch the DOM. This separation is what makes them easy to test
// and reuse (and it's exactly how you'll think in React).
// ============================================================================

// 1) SEARCH — keep coins whose name OR symbol contains the query (case-insensitive)
function searchCoins(list, query) {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  // TODO: ____ use .filter to keep coins where name or symbol includes `q`.
  // Hint: coin.name.toLowerCase().includes(q) || coin.symbol.toLowerCase().includes(q)
  return list; // replace: return list.filter(...)
}

// 2) FILTER — 'gainers' = up over 24h, 'losers' = down, 'all' = everything
function filterCoins(list, filter) {
  if (filter === 'all') return list;
  // TODO: ____ use .filter so that:
  //   'gainers' keeps coins with price_change_percentage_24h >= 0
  //   'losers'  keeps coins with price_change_percentage_24h < 0
  return list; // replace with the filtered result
}

// 3) SORT — return a NEW sorted array (never mutate the input!)
function sortCoins(list, key) {
  // We copy first with spread so .sort() doesn't mutate the original array.
  const copy = [...list];
  // TODO: ____ sort `copy` with the right comparator for `key`:
  //   'market_cap' -> by market_cap, DESCENDING (b - a)
  //   'price'      -> by current_price, DESCENDING
  //   'change'     -> by price_change_percentage_24h, DESCENDING
  //   'name'       -> by name, A→Z (a.name.localeCompare(b.name))
  // Hint: sort's comparator returns a number; (a, b) => b.x - a.x sorts descending.
  // Use a switch or if/else and `copy.sort(...)`.
  return copy; // replace: sort copy, then return it
}

// 4) STATS — derive summary numbers with reduce/find
function getStats(list) {
  // TODO: ____ total market cap of `list` using .reduce (start the sum at 0).
  // Hint: list.reduce((sum, coin) => sum + coin.market_cap, 0)
  const totalCap = 0; // replace

  // TODO: ____ the single biggest 24h gainer using .reduce.
  // Compare price_change_percentage_24h; return the coin with the highest one.
  // Guard the empty case: if list is empty, leave topGainer as null.
  const topGainer = list.length === 0 ? null : list[0]; // replace list[0] with a .reduce that finds the max gainer

  return { count: list.length, totalCap, topGainer };
}

// ============================================================================
// RENDERING — turns data into HTML. The chain below is the heart of the app.
// ============================================================================

function render() {
  // The pipeline: search -> filter -> sort. Each step returns new data.
  const visible = sortCoins(
    filterCoins(searchCoins(coins, state.query), state.filter),
    state.sortKey,
  );

  // Stats reflect what's currently visible.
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

  // TODO: ____ use .map to turn each visible coin into a <li> row string,
  // then join them into one HTML string. Each row should show:
  //   name + uppercased symbol, price (fmtPrice), and change (fmtPct),
  // and have class "coin-row up" or "coin-row down" based on the 24h change.
  // Hint: const rows = visible.map((coin) => `...`).join('');
  const rows = ''; // replace with the mapped + joined rows
  listEl.innerHTML = rows;

  emptyEl.hidden = visible.length !== 0;
}

// ============================================================================
// EVENTS — update state, then re-render. (Review from Module 1.)
// ============================================================================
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
  // toggle the active chip
  filtersEl
    .querySelectorAll('.chip')
    .forEach((c) => c.classList.remove('is-active'));
  btn.classList.add('is-active');
  render();
});

// First paint
render();
