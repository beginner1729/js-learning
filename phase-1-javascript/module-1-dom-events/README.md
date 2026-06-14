# Module 1 — DOM & Events 🎮 Reaction Timer

**What you're building:** a one-button reaction-time game. Click _Start_, wait for the
box to flash green, then click it as fast as you can. The game measures your reaction
in milliseconds, tracks your best, and politely rejects clicks that come too early.

**Why this project:** a game is the perfect first project for the DOM because it's
*all events and state changes* — exactly what manipulating a web page is about.

## Concepts this module teaches

- **Selecting elements** — `document.querySelector` with CSS selectors, queried once
  and reused.
- **Listening for events** — `addEventListener('click', handler)` and how a handler
  fires every time the event happens.
- **Changing the page** — `textContent` (safe, plain text) vs `innerHTML` (parses
  HTML — handy but a security/perf footgun), and `element.dataset` for reading/writing
  `data-*` attributes.
- **Driving UI from state** — we store the current phase in `data-state` and let
  **CSS** decide how each phase looks. JS only says *what* phase we're in.
- **Timers** — `setTimeout` to schedule the green flash, `clearTimeout` to cancel it,
  and `performance.now()` to measure elapsed time precisely.

> Refresher (you know this): an *event* is something that happens in the browser
> (a click, a keypress). A *handler* is a function you register to run when it happens.

## How to run

From the repo root:

```bash
npm install   # first time only
npm run dev
```

Open the printed URL and go to `/phase-1-javascript/module-1-dom-events/`.

> **Expected at first:** the page renders, but the console shows an error and clicks do
> nothing — because the element references are still `null`. Your **first** blank
> (selecting `#pad`) clears that error. Fill blanks top-to-bottom and the game comes
> alive piece by piece.

## Your task — fill the blanks in `main.js`

Work top to bottom. Each `// TODO: ____` has a hint explaining *what* and *why*.

1. **Warm-ups:** select `#pad`, then `#last`, `#best`, `#rounds`.
2. **Applied:** in `setState`, set `pad.dataset.state` and `message.textContent`.
3. **Applied:** in `handlePadClick`, compute the reaction time, update the scoreboard,
   and track the best time.
4. **Wire it up:** add the `click` listener that starts a round.

When the game works, **check yourself** against
[`solutions/main.solution.js`](./solutions/main.solution.js).

### "Make it your own" (no hints)

Pick at least one:

- Add a **keyboard** control: pressing the spacebar should also count as clicking the
  pad. (Hint: listen for `'keydown'` on `document` and check `event.code`.)
- Show an **average** reaction time across all rounds in the scoreboard.
- Add a **"Too soon" counter** so the player can see how often they jumped early.

## ✅ Definition of done

- `npm run dev` runs the game with no console errors once blanks are filled.
- `npm run lint` and `npm run format:check` pass.
- You completed at least one "make it your own" extension.

## Check your understanding

1. Why do we query the DOM elements **once** at the top instead of inside the click
   handler each time?
2. What's the difference between `textContent` and `innerHTML`, and why is
   `textContent` the right choice for the message here?
3. We store the game phase in `data-state` and style it in CSS. What's the benefit over
   setting `pad.style.background = 'green'` directly in JavaScript?
4. `setTimeout` schedules the green flash. Why do we keep its return value in
   `waitTimer`, and when do we use `clearTimeout`?
5. Why `performance.now()` to measure the reaction instead of, say, counting clicks?

## Resources (when you're stuck)

- [MDN — `EventTarget.addEventListener()`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)
- [MDN — `Document.querySelector()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector)
- [MDN — `textContent` vs `innerHTML`](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)
- [javascript.info — Introduction to browser events](https://javascript.info/introduction-browser-events)

## 📌 Guided commit

Once the game works and lint/format pass:

```bash
git add phase-1-javascript/module-1-dom-events
git commit -m "Module 1: build Reaction Timer (DOM selection, events, state via data-attrs)"
```
