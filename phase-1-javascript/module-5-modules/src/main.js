// ============================================================================
// Module 5 — Modules & Structure: main.js is now an ORCHESTRATOR.
// ----------------------------------------------------------------------------
// Notice how little logic lives here. main.js wires modules together and owns
// the UI state — the actual work (formatting, fetching, transforming, rendering
// a row) lives in focused modules it imports. This is the shape of every real
// frontend app, and the structure React projects use too.
//
// These imports are written for you — read them as the lesson on import syntax.
// Each `{ name }` must be EXPORTED from the file it's imported from; adding
// those `export` keywords is your job (see the TODOs in the other files).
// ============================================================================

import { fetchCoins } from './services/coingecko.js';
import { searchCoins, sortCoins, getStats } from './utils/transform.js';
import { coinRow } from './components/coinRow.js';
import { statsBar } from './components/statsBar.js';

// DOM refs
const statusEl = document.querySelector('#status');
const statsEl = document.querySelector('#stats');
const listEl = document.querySelector('#list');
const searchEl = document.querySelector('#search');
const sortEl = document.querySelector('#sort');
const refreshBtn = document.querySelector('#refresh');

// UI state: the coins we last fetched, plus the current query/sort.
const state = {
  allCoins: [],
  query: '',
  sortKey: 'market_cap',
};

function renderStatus(kind, message) {
  statusEl.hidden = kind === 'ok';
  statusEl.className = `status status--${kind}`;
  if (kind === 'loading') {
    statusEl.innerHTML = `<span class="spinner"></span> ${message}`;
  } else if (kind === 'error') {
    statusEl.innerHTML = `<p>⚠️ ${message}</p><button id="retry" class="btn">Try again</button>`;
    statusEl.querySelector('#retry').addEventListener('click', load);
  }
}

// Re-draw the stats + list from current state. Uses the imported modules.
function render() {
  // TODO: ____ build the visible list by chaining the imported transforms:
  //   1) searchCoins(state.allCoins, state.query)
  //   2) sortCoins(that, state.sortKey)
  // Then render:
  //   3) statsEl.innerHTML = statsBar(getStats(visible))
  //   4) listEl.innerHTML = visible.map(coinRow).join('')
  // (Write those four steps here.)
  const visible = state.allCoins; // replace step 1+2
  statsEl.innerHTML = ''; // replace step 3
  listEl.innerHTML = ''; // replace step 4
}

async function load() {
  renderStatus('loading', 'Loading live prices…');
  refreshBtn.disabled = true;
  try {
    state.allCoins = await fetchCoins();
    renderStatus('ok');
    render();
  } catch (err) {
    renderStatus('error', err.message);
  } finally {
    refreshBtn.disabled = false;
  }
}

searchEl.addEventListener('input', (e) => {
  state.query = e.target.value;
  render();
});

sortEl.addEventListener('change', (e) => {
  state.sortKey = e.target.value;
  render();
});

refreshBtn.addEventListener('click', load);

load();
