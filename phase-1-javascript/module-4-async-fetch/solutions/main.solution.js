// ============================================================================
// Module 4 — SOLUTION.
// ============================================================================

const API_URL =
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&price_change_percentage=24h';

const fmtPrice = (v) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: v < 1 ? 4 : 2,
  }).format(v);

const fmtPct = (v) => `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`;

const statusEl = document.querySelector('#status');
const listEl = document.querySelector('#list');
const refreshBtn = document.querySelector('#refresh');

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchCoins() {
  const res = await fetch(API_URL);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  const data = await res.json();
  return data;
}

function renderLoading() {
  statusEl.hidden = false;
  statusEl.className = 'status status--loading';
  statusEl.innerHTML = `<span class="spinner"></span> Loading live prices…`;
  listEl.innerHTML = '';
}

function renderError(message) {
  statusEl.hidden = false;
  statusEl.className = 'status status--error';
  statusEl.innerHTML = `
    <p>⚠️ Couldn't load prices.</p>
    <p class="status__detail">${message}</p>
    <button id="retry" class="btn">Try again</button>
  `;
  statusEl.querySelector('#retry').addEventListener('click', load);
}

function renderCoins(coins) {
  statusEl.hidden = true;
  listEl.innerHTML = coins
    .map(
      (coin) => `
      <li class="coin-row ${coin.price_change_percentage_24h >= 0 ? 'up' : 'down'}">
        <img class="coin-row__icon" src="${coin.image}" alt="" width="24" height="24" />
        <span class="coin-row__name">${coin.name} <span class="muted">${coin.symbol.toUpperCase()}</span></span>
        <span class="coin-row__price">${fmtPrice(coin.current_price)}</span>
        <span class="coin-row__change">${fmtPct(coin.price_change_percentage_24h ?? 0)}</span>
      </li>`,
    )
    .join('');
}

async function load() {
  renderLoading();
  refreshBtn.disabled = true;

  try {
    await wait(300); // avoid a jarring spinner flash on fast networks
    const coins = await fetchCoins();
    renderCoins(coins);
  } catch (err) {
    renderError(err.message);
  } finally {
    refreshBtn.disabled = false;
  }
}

refreshBtn.addEventListener('click', load);

load();
