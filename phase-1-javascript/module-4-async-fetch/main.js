// ============================================================================
// Module 4 — Async JS & Fetch: CryptoDash goes LIVE
// ----------------------------------------------------------------------------
// We replace the bundled snapshot with real data from the CoinGecko API.
// Networks are slow and unreliable, so we handle THREE states explicitly:
// loading, error, and success. Fill every `// TODO: ____`.
// ============================================================================

// The free, key-less CoinGecko endpoint. Returns the same shape as our mock.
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

// --- Warm-up: a Promise-returning timer -------------------------------------
// `setTimeout` is callback-based. Wrapping it in a Promise lets us `await` it.
// This is the bridge from "callbacks" to "async/await".
//
// TODO: ____ return a Promise that resolves after `ms` milliseconds.
// Hint: new Promise((resolve) => setTimeout(resolve, ms))
function wait(ms) {
  return Promise.resolve(); // replace with the setTimeout-based Promise
}

// --- The data call ----------------------------------------------------------
// An async function ALWAYS returns a Promise. `await` pauses inside it until
// the awaited Promise settles — without blocking the rest of the page.
async function fetchCoins() {
  // TODO: ____ await fetch(API_URL) and store the Response in `res`.
  const res = undefined; // replace: const res = await fetch(API_URL);

  // A failed request (404, 429 rate-limit, 500) still RESOLVES — fetch only
  // rejects on network failure. So we must check res.ok ourselves and throw.
  // TODO: ____ if (!res.ok) throw a new Error including res.status.
  // Hint: throw new Error(`Request failed: ${res.status}`);

  // TODO: ____ parse and return the JSON body.
  // Hint: const data = await res.json(); return data;
  return []; // replace
}

// --- Rendering (provided) ---------------------------------------------------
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
  // Wire the retry button created above.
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

// --- Orchestration: tie the states together --------------------------------
// `load` is the only function that touches UI state. It runs the async flow
// and decides what to show. This is the pattern you'll repeat in useEffect.
async function load() {
  renderLoading();
  refreshBtn.disabled = true;

  // TODO: ____ wrap the data flow in try / catch / finally:
  //   try    -> const coins = await fetchCoins(); then renderCoins(coins).
  //             (Optional: `await wait(300)` first so the spinner doesn't flash.)
  //   catch  -> renderError(err.message)
  //   finally-> refreshBtn.disabled = false (always re-enable, success or not)
  //
  // Write the try/catch/finally block here:
  renderError('Not implemented yet — fill in the load() function.');
  refreshBtn.disabled = false;
}

refreshBtn.addEventListener('click', load);

// Kick off the first load when the page opens.
load();
