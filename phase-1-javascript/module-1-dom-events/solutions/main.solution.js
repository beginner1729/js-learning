// ============================================================================
// Module 1 — SOLUTION. Compare against your main.js after you've attempted it.
// Yours doesn't have to match line-for-line — only behave the same.
// ============================================================================

const pad = document.querySelector('#pad');
const message = document.querySelector('#message');
const startBtn = document.querySelector('#start');

const lastEl = document.querySelector('#last');
const bestEl = document.querySelector('#best');
const roundsEl = document.querySelector('#rounds');

let greenAt = 0;
let waitTimer = null;
let bestTime = Infinity;
let rounds = 0;

function setState(state, text) {
  pad.dataset.state = state;
  message.textContent = text;
}

function formatMs(ms) {
  return `${Math.round(ms)} ms`;
}

function startRound() {
  setState('waiting', 'Wait for green…');
  const delay = 1000 + Math.random() * 3000;
  waitTimer = setTimeout(() => {
    greenAt = performance.now();
    setState('go', 'CLICK NOW!');
  }, delay);
}

function handlePadClick() {
  const state = pad.dataset.state;

  if (state === 'idle' || state === 'done' || state === 'tooSoon') {
    return;
  }

  if (state === 'waiting') {
    clearTimeout(waitTimer);
    setState('tooSoon', 'Too soon! Press Start to retry.');
    return;
  }

  if (state === 'go') {
    const reaction = performance.now() - greenAt;
    rounds += 1;

    lastEl.textContent = formatMs(reaction);
    roundsEl.textContent = String(rounds);

    if (reaction < bestTime) {
      bestTime = reaction;
      bestEl.textContent = formatMs(reaction);
    }

    setState('done', `${formatMs(reaction)} — press Start to go again`);
  }
}

startBtn.addEventListener('click', startRound);
pad.addEventListener('click', handlePadClick);
