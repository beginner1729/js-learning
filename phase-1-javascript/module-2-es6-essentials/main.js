// ============================================================================
// Module 2 — ES6+ Essentials: CryptoDash data layer
// ----------------------------------------------------------------------------
// Goal: turn raw coin objects into clean, display-ready data using modern JS:
// destructuring, template literals, default parameters, spread/rest, arrows.
// Fill every `// TODO: ____`. Check ./solutions/main.solution.js when done.
// ============================================================================

import { coins } from './data/coins.js';

const featuredEl = document.querySelector('#featured');
const listEl = document.querySelector('#list');

// --- 1. Formatting helpers (arrow functions + default params) ---------------

// Format a number as currency. `currency` has a DEFAULT of 'USD', so callers
// can usually omit it. Intl.NumberFormat does the locale-aware heavy lifting.
const formatPrice = (value, currency = 'USD') =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    // show more decimals for sub-$1 coins, fewer for large prices
    maximumFractionDigits: value < 1 ? 4 : 2,
  }).format(value);

// Format a big number compactly: 1326000000000 -> "$1.33T".
const formatCompact = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value);

// TODO: ____ write `formatPercent` as an ARROW FUNCTION taking `value`.
// It should return a string like "+1.84%" or "-0.92%".
// Hints:
//   - A leading '+' only for non-negative values: use a ternary on value >= 0.
//   - Use a TEMPLATE LITERAL: `${sign}${value.toFixed(2)}%`.
const formatPercent = (value) => ''; // replace the body

// --- 2. Transform one coin into a display object ----------------------------

// Take a raw coin and return a tidy object the UI can render directly.
// We DESTRUCTURE the fields we need from the parameter, then build new values.
function toDisplayCoin(coin) {
  // TODO: ____ destructure these fields from `coin` in the parameter or here:
  //   name, symbol, current_price, price_change_percentage_24h, market_cap
  // Hint: const { name, symbol, current_price, ... } = coin;
  // (one statement here)

  // TODO: ____ return a NEW object with display-ready fields.
  // Use the helpers above. Expected shape:
  //   {
  //     name,
  //     symbol: symbol.toUpperCase(),
  //     price: formatPrice(current_price),
  //     change: formatPercent(price_change_percentage_24h),
  //     isUp: price_change_percentage_24h >= 0,
  //     marketCap: formatCompact(market_cap),
  //   }
  return {}; // replace with the object above
}

// --- 3. One-line summary using a template literal ---------------------------

// TODO: ____ return a sentence like:
//   "Bitcoin (BTC) is trading at $67,250.42, +1.84% in the last 24h."
// Build it from a display coin using a TEMPLATE LITERAL.
const describeCoin = (displayCoin) => ''; // replace the body

// --- 4. Rendering -----------------------------------------------------------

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
  // A plain loop for now — Module 3 replaces this with array methods.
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

// --- 5. Boot ----------------------------------------------------------------
// The first coin is featured; the rest fill the list. We use REST to split.

// TODO: ____ use array destructuring + REST to get the first coin and the rest:
//   const [first, ...others] = coins;
// (one statement here, then the two render calls below will work)
const first = coins[0]; // replace this line with destructuring above
const others = coins.slice(1); // replace this line too

renderFeatured(first);
renderList([first, ...others]); // SPREAD: rebuild the full list from the parts
