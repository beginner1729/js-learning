# Module 4 — Async JS & Fetch 📊 CryptoDash goes LIVE

**What you're building:** CryptoDash stops using the bundled snapshot and fetches
**real, current prices** from the free [CoinGecko API](https://www.coingecko.com/en/api).
Because the network is slow and can fail, you'll handle three states explicitly:
**loading → success / error**, with a retry and a refresh button.

**Why this matters:** every real app talks to a server. The hard part isn't the happy
path — it's gracefully handling waiting and failure. The loading/error/success pattern
you build here is *exactly* what you'll reproduce inside React's `useEffect` later.

## Concepts this module teaches

- **`setTimeout` + Promises** — wrapping a callback timer in a Promise so you can
  `await` it (the `wait` warm-up).
- **Promises** — a value that arrives *later*; it resolves or rejects.
- **`async` / `await`** — write asynchronous code that reads top-to-bottom. An `async`
  function always returns a Promise; `await` pauses inside it without freezing the page.
- **`fetch`** — make the HTTP request; remember it only rejects on *network* failure,
  so you must check `res.ok` and `throw` on bad statuses yourself.
- **Loading & error states** — the UX of async: show a spinner, catch errors, offer a
  retry.
- **The event loop (concept)** — why `await` doesn't block clicks or animations.

> Refresher: a callback runs "later, when X happens." A Promise is an *object*
> representing that future result, which is what makes `await` and `.catch()` possible.

## How to run

```bash
npm run dev
```

Open `/phase-1-javascript/module-4-async-fetch/`. Before you fill the blanks you'll see
the error state ("Not implemented yet"). After, you'll see a spinner, then live prices.

> **Heads up — rate limits.** CoinGecko's free, key-less API limits requests. If you
> refresh a lot you may get a `429` — your **error state** will show it, which is a
> perfect real-world demonstration. Wait a minute and hit *Try again*. (If you're
> offline, you'll see a network error instead — also handled.)

## Your task — fill the blanks in `main.js`

1. **Warm-up:** `wait(ms)` — return `new Promise((resolve) => setTimeout(resolve, ms))`.
2. **`fetchCoins`:** `await fetch(...)`, check `res.ok` and `throw` if not, then
   `await res.json()` and return it.
3. **`load`:** the orchestration — `try` (await + render success), `catch`
   (`renderError(err.message)`), `finally` (re-enable the button).

Make it fail on purpose to see your error handling: temporarily break `API_URL` (e.g.
add a typo), reload, and confirm the error state + retry work. Then fix it.

Check yourself against [`solutions/main.solution.js`](./solutions/main.solution.js).

### "Make it your own" (no hints)

- Add a "Last updated HH:MM:SS" line that refreshes on every successful load.
- **Auto-refresh** every 60s with `setInterval` (and clear it — think about when).
- Bring back **search/sort** from Module 3 on top of the live data.

## ✅ Definition of done

- First load shows a spinner, then live coins. Refresh works. A forced failure shows
  the error state with a working retry.
- `npm run lint` and `npm run format:check` pass.
- You completed at least one extension.

## Check your understanding

1. `fetch` resolved successfully but the server returned `404`. Does the `catch` block
   run? Why or why not — and what do we do about it?
2. What does `await` actually do to the function it's in, and why doesn't it freeze the
   whole page while waiting?
3. Why is the spinner/error/list logic all inside `load()` rather than spread across
   `fetchCoins()`? (Think separation of concerns.)
4. What goes in `finally`, and why is re-enabling the button the right thing to put
   there instead of in `try`?
5. What is `wait(300)` buying us, and what does it reveal about how `await` sequences
   async steps?

## Resources (when you're stuck)

- [MDN — Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [javascript.info — Async/await](https://javascript.info/async-await)
- [javascript.info — The event loop: microtasks and macrotasks](https://javascript.info/event-loop) (the genuinely tricky bit)
- [MDN — Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)

## 📌 Guided commit

```bash
git add phase-1-javascript/module-4-async-fetch
git commit -m "Module 4: CryptoDash live data (fetch, async/await, loading/error states)"
```
