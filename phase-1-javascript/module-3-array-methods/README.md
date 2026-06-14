# Module 3 — Array Methods 📊 CryptoDash (search / filter / sort / stats)

**What you're building:** CryptoDash gets *interactive*. A search box, gainer/loser
filters, a sort dropdown, and a live stats bar (coin count, total market cap, top
gainer) — all powered by array methods over the same coin data.

**Why this matters most:** `map`, `filter`, `find`, `sort`, and `reduce` are the
single most important JS skills for frontend work. **React is built on them** — you
render lists with `map`, derive UI with `filter`/`reduce`, and never mutate data in
place. Get fluent here and React will feel familiar.

## Concepts this module teaches

- **`filter`** — keep items that match a condition (search, gainers/losers).
- **`map`** — transform every item (coins → HTML rows).
- **`sort`** — order a **copy** (`[...list].sort(comparator)`); never mutate the
  original. Comparators: `(a, b) => b.x - a.x` for descending numbers,
  `a.name.localeCompare(b.name)` for text.
- **`reduce`** — collapse a list to one value (total market cap; the top gainer).
- **Chaining / pipelines** — `sort(filter(search(data)))`: each step takes data and
  returns new data, never touching the DOM.

> Key habit introduced here: **pure data functions**. `searchCoins`, `filterCoins`,
> `sortCoins`, and `getStats` take data in and return data out — no DOM, no surprises.
> Rendering is a separate step. This is exactly the mental model React rewards.

## How to run

```bash
npm run dev
```

Open `/phase-1-javascript/module-3-array-methods/`. Until you fill the blanks the list
is empty and the controls do nothing — the pipeline returns the data unchanged.

## Your task — fill the blanks in `main.js`

1. **`searchCoins`** — `filter` by name OR symbol containing the query.
2. **`filterCoins`** — `filter` gainers (`>= 0`) vs losers (`< 0`).
3. **`sortCoins`** — `sort` a copy by the chosen key (4 cases).
4. **`getStats`** — `reduce` for total market cap; `reduce` for the top gainer.
5. **`render`** — `map` each visible coin to a `<li>` row, then `join('')`.

Then play with the UI — search "bit", toggle Gainers, sort by 24h change. Watch the
stats update. Check yourself against
[`solutions/main.solution.js`](./solutions/main.solution.js).

### "Make it your own" (no hints)

- Add an **"Avg 24h change"** stat (hint: `reduce` to sum, divide by `count`).
- Add a sort direction toggle (asc/desc) instead of always descending.
- Highlight the **top gainer's row** in the list with a special class.

## ✅ Definition of done

- Search, filters, sort, and stats all work and stay in sync.
- `npm run lint` and `npm run format:check` pass.
- You completed at least one extension.

## Check your understanding

1. Why do we `[...list]` **before** calling `.sort()`? What bug appears if we don't?
2. `map` vs `filter`: which one always returns an array the **same length** as the
   input, and which can return a **shorter** one?
3. Explain `reduce((sum, coin) => sum + coin.market_cap, 0)` — what are `sum`, `coin`,
   and the `0`?
4. The render pipeline is `sortCoins(filterCoins(searchCoins(...)))`. Why does the
   order of these steps not change the final list — and would it ever?
5. Why keep the data functions free of any `document.querySelector` / DOM code?

## Resources (when you're stuck)

- [MDN — Array methods overview](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#instance_methods)
- [MDN — `Array.prototype.reduce()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
- [javascript.info — Array methods](https://javascript.info/array-methods)
- [Codewars — "Array" practice katas](https://www.codewars.com/kata/search/javascript?q=&tags=Arrays) (filter/map/reduce drills)

## 📌 Guided commit

```bash
git add phase-1-javascript/module-3-array-methods
git commit -m "Module 3: CryptoDash search/filter/sort/stats (map, filter, sort, reduce)"
```
