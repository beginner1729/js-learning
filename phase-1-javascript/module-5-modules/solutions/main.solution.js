// SOLUTION — src/main.js (the render() pipeline filled in)
import { fetchCoins } from './services/coingecko.js';
import { searchCoins, sortCoins, getStats } from './utils/transform.js';
import { coinRow } from './components/coinRow.js';
import { statsBar } from './components/statsBar.js';

const statusEl = document.querySelector('#status');
const statsEl = document.querySelector('#stats');
const listEl = document.querySelector('#list');
const searchEl = document.querySelector('#search');
const sortEl = document.querySelector('#sort');
const refreshBtn = document.querySelector('#refresh');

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

function render() {
  const visible = sortCoins(
    searchCoins(state.allCoins, state.query),
    state.sortKey,
  );
  statsEl.innerHTML = statsBar(getStats(visible));
  listEl.innerHTML = visible.map(coinRow).join('');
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
