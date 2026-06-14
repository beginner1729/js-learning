# Module 5 — Modules & Structure 📊 CryptoDash, refactored

**What you're building:** *nothing new visually* — and that's the point. You take the
live, searchable dashboard and **split one big file into focused ES modules** with
clear boundaries: `utils/`, `services/`, `components/`. Same app, professional shape.

**Why we refactor now (the call-out):** by Module 4, a single `main.js` was doing
*everything* — formatting, fetching, transforming, rendering, event handling. That's
fine for 60 lines and miserable at 600. When a file grows past one clear
responsibility, you **split by responsibility**. This is the moment to learn *why* and
*how* — because every React project you'll ever open is organized exactly this way.

## The structure (and the reasoning)

```
src/
  main.js                 # orchestrator: owns UI state, wires modules together
  services/
    coingecko.js          # the ONLY file that knows about the API
  utils/
    format.js             # pure formatters (data in → string out)
    transform.js          # pure data transforms (search/sort/stats)
  components/
    coinRow.js            # how ONE coin looks as HTML
    statsBar.js           # how the stats summary looks
```

The guiding rule: **each module has one reason to change.** If the API changes, you
touch `services/`. If a price should show 3 decimals, you touch `format.js`. `main.js`
shouldn't care *how* a coin is fetched or formatted — only *when* to do it. That's
**low coupling, high cohesion**, and it's what keeps big codebases sane.

## Concepts this module teaches

- **Named exports / imports** — `export function foo` ↔ `import { foo } from './x.js'`.
- **Module boundaries** — grouping code by responsibility, not by accident.
- **The dependency graph** — `components/` depend on `utils/`; `main.js` depends on
  everything; `utils/` depend on nothing (so they're trivially reusable).
- **`services/` vs `utils/` vs `components/`** — a convention you'll keep using through
  React and Next.js.

## How to run

```bash
npm run dev
```

Open `/phase-1-javascript/module-5-modules/`. Until the exports/imports are wired, the
console shows module errors like *"does not provide an export named 'coinRow'"* — that
error message is your to-do list.

## Your task — fill the blanks

Work file by file (the errors guide you):

1. `utils/format.js` — `export` all three formatters.
2. `utils/transform.js` — `export` all three transforms.
3. `services/coingecko.js` — `export` `fetchCoins`.
4. `components/coinRow.js` — `export` `coinRow`.
5. `components/statsBar.js` — **write the `import`** for the formatters (delete the
   stubs), and `export` `statsBar`.
6. `src/main.js` — fill in `render()` to chain `searchCoins` → `sortCoins` → `getStats`
   / `statsBar` / `coinRow.map().join('')`.

Check yourself against the files in [`solutions/`](./solutions/).

### "Make it your own" (no hints)

- Add a new component `header.js` that renders the title bar, and use it from `main.js`.
- Add a `utils/storage.js` with `save(key, value)` / `load(key)` wrapping
  `localStorage`, and remember the user's last sort choice across reloads.
- Try a **default export** somewhere and notice how the import syntax differs
  (`import coinRow from ...` with no braces) — then decide which you prefer and why.

## ✅ Definition of done

- App works exactly as in Module 4 (live, searchable, sortable), now fully modular.
- `npm run lint` and `npm run format:check` pass.
- You completed at least one extension.

## Check your understanding

1. What's the difference between a **named** export and a **default** export, in both
   how you write it and how you import it?
2. Why does `utils/format.js` import *nothing*, while `main.js` imports almost
   everything? What does that say about where each sits in the dependency graph?
3. `coinRow.js` imports its formatters instead of redefining them. What problem from
   Modules 3–4 (where we copy-pasted `fmtPrice`) does that solve?
4. If CoinGecko renamed a field, which file(s) would you change — and which would you
   be confident *not* to touch?
5. Why is it valuable that `searchCoins`/`sortCoins` live in `utils/` with no DOM code,
   when you think ahead to testing them (Phase 3) or reusing them in React (Phase 2)?

## Resources (when you're stuck)

- [MDN — JavaScript modules (`import`/`export`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [javascript.info — Modules, introduction](https://javascript.info/modules-intro)
- [javascript.info — Export and Import](https://javascript.info/import-export)

## 📌 Guided commit — and close out Phase 1

```bash
git add phase-1-javascript/module-5-modules
git commit -m "Module 5: refactor CryptoDash into modules (services/utils/components)"
```

Then update your progress in [`ROADMAP.md`](../../ROADMAP.md) (check the Phase 1 boxes)
and commit that too:

```bash
git add ROADMAP.md
git commit -m "Mark Phase 1 complete"
```

🎉 **That's Phase 1.** You've built a game and a live, modular data dashboard in vanilla
JS — and you're now thinking in the exact patterns React is built on. When you're
ready, ask me to build **Phase 2 (React)**.
