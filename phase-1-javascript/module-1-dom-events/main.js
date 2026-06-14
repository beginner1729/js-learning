// ============================================================================
// Module 1 — DOM & Events: Reaction Timer
// ----------------------------------------------------------------------------
// Fill in every `// TODO: ____`. The boilerplate around them is done for you.
// The game runs without errors before you start — it just won't *work* yet.
// Check yourself against ./solutions/main.solution.js when you're done.
// ============================================================================

// --- 1. Grab the elements we need from the DOM ------------------------------
// We query once, up front, and reuse the references. Querying the DOM on every
// click would be wasteful and harder to read.
//
// TODO: ____ select the play area button (id="pad") with document.querySelector.
// Hint: querySelector takes a CSS selector string. An id selector starts with '#'.
const pad = null; // replace null

// These two are done for you — follow the same pattern for the blanks below.
const message = document.querySelector('#message');
const startBtn = document.querySelector('#start');

// TODO: ____ select the three scoreboard values: #last, #best, #rounds.
const lastEl = null; // replace null
const bestEl = null; // replace null
const roundsEl = null; // replace null

// --- 2. Game state ----------------------------------------------------------
// Plain variables hold the state of the game between events.
let greenAt = 0; // performance.now() timestamp when the pad turned green
let waitTimer = null; // id from setTimeout, so we can cancel it if needed
let bestTime = Infinity; // lowest reaction time so far (ms)
let rounds = 0; // how many valid rounds played

// --- 3. Helpers that change what the user sees ------------------------------

// Put the pad into a named phase. We drive everything off data-state + classes
// so the *styling* lives in CSS, not in JS. JS just says "we're in this phase".
function setState(state, text) {
  // TODO: ____ set the pad's data-state attribute to `state`.
  // Hint: an element's data-* attributes are read/written via el.dataset.
  //   el.dataset.state = 'waiting'  ->  <button data-state="waiting">
  // (one line here)
  // TODO: ____ show `text` inside the message span.
  // Use textContent (NOT innerHTML): we're showing plain text, and textContent
  // can't accidentally inject HTML. Safer and faster.
  // (one line here)
}

function formatMs(ms) {
  return `${Math.round(ms)} ms`;
}

// --- 4. The round lifecycle -------------------------------------------------

function startRound() {
  // Reset to the "waiting" phase (red box, "Wait for green...").
  setState('waiting', 'Wait for green…');

  // After a RANDOM delay between 1s and 4s, turn the pad green.
  const delay = 1000 + Math.random() * 3000;
  waitTimer = setTimeout(() => {
    greenAt = performance.now(); // mark the exact moment it went green
    setState('go', 'CLICK NOW!');
  }, delay);
}

function handlePadClick() {
  const state = pad.dataset.state;

  if (state === 'idle' || state === 'done' || state === 'tooSoon') {
    return; // clicking the pad does nothing between rounds
  }

  if (state === 'waiting') {
    // They jumped the gun. Cancel the pending "go" and scold them gently.
    clearTimeout(waitTimer);
    setState('tooSoon', 'Too soon! Press Start to retry.');
    return;
  }

  if (state === 'go') {
    // TODO: ____ compute the reaction time in ms.
    // It's the time elapsed between the pad turning green (greenAt) and now.
    // Hint: performance.now() gives the current time in ms.
    const reaction = 0; // replace 0 with the calculation

    rounds += 1;

    // TODO: ____ update the "Last" and "Rounds" scoreboard values.
    // Use formatMs(reaction) for last, and String(rounds) for rounds.
    // (two lines here — set lastEl.textContent and roundsEl.textContent)

    // TODO: ____ if this reaction beats bestTime, update bestTime AND bestEl.
    // Hint: a single `if` comparing reaction < bestTime.
    // (a few lines here)

    setState('done', `${formatMs(reaction)} — press Start to go again`);
  }
}

// --- 5. Wire up the events --------------------------------------------------
// addEventListener connects a DOM event (like 'click') to a function.

// TODO: ____ when #start is clicked, run startRound.
// Hint: startBtn.addEventListener('click', startRound)
// (one line here)

// This one is done for you:
pad.addEventListener('click', handlePadClick);
