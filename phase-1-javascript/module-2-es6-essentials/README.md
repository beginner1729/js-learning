# Module 2 — ES6+ Essentials 📊 CryptoDash (data layer)

**What you're building:** the start of **CryptoDash**, a crypto market dashboard you'll
grow across the whole course. Right now it reads a bundled snapshot of coin data and
turns it into clean, display-ready values: formatted prices, signed percentages, a
"coin of the day" card, and a market list.

**Why this project:** real apps are mostly *data in → readable UI out*. Modern JS
syntax exists to make that transformation concise and clear — so we learn it by doing
exactly that.

## Concepts this module teaches

- **Arrow functions** — `const f = (x) => ...` and when the concise body returns
  implicitly.
- **Default parameters** — `formatPrice(value, currency = 'USD')`.
- **Destructuring** — pulling fields out of an object: `const { name, symbol } = coin;`
  and arrays: `const [first, ...rest] = coins;`.
- **Spread / rest** — `...` to gather (`...rest`) and to expand (`[first, ...others]`).
- **Template literals** — `` `${name} (${symbol})` `` for building strings.

> Refresher: `Intl.NumberFormat` is a built-in that formats numbers as currency,
> percentages, or compact notation ("$1.33T") in a locale-aware way. We give you the
> two number formatters; you write the percent one and wire them together.

## How to run

```bash
npm run dev
```

Open `/phase-1-javascript/module-2-es6-essentials/`. Before you fill the blanks the
page loads but the card/list show empty or `undefined` values — that's your cue.

## Your task — fill the blanks in `main.js`

1. **Warm-up:** finish `formatPercent` (arrow fn + ternary + template literal).
2. **Applied:** `toDisplayCoin` — **destructure** the fields you need, then **return a
   new object** of display-ready values.
3. **Applied:** `describeCoin` — build the one-line summary with a **template literal**.
4. **Wire it up:** use **array destructuring + rest** to split `coins` into `first` and
   `others`, then let the render calls run (note the **spread** in `[first, ...others]`).

Check yourself against [`solutions/main.solution.js`](./solutions/main.solution.js).

> Note: in your `main.js` the import path is `./data/coins.js`. The solution lives one
> folder deeper, so it imports from `../data/coins.js` — same file, different relative
> path.

### "Make it your own" (no hints)

- Add a `rank` field to each display coin (its 1-based position in the list) and show
  `#1`, `#2`, … in the market rows.
- Make `describeCoin` say `"up"` / `"down"` in words instead of just the signed %.
- Add a `formatSupply` helper and show circulating supply (e.g. `19.71M BTC`) on the
  featured card.

## ✅ Definition of done

- The featured card and full list render with correctly formatted values.
- `npm run lint` and `npm run format:check` pass.
- You completed at least one extension.

## Check your understanding

1. Why does `toDisplayCoin` **return a new object** instead of mutating the coin it
   received? (Think about who else might use that coin data.)
2. When can an arrow function omit the `return` keyword, and when do you need braces
   `{ ... }` and an explicit `return`?
3. What does `const [first, ...others] = coins;` give you, and how is the `...` here
   different from the `...` in `[first, ...others]`?
4. Default parameters: what does `formatPrice(2.5)` use for `currency`, and how would
   you format the same value in EUR?
5. Why are template literals nicer than `'' + name + ' (' + symbol + ')'` for building
   the summary string?

## Resources (when you're stuck)

- [MDN — Destructuring assignment](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment)
- [MDN — Spread syntax (`...`)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)
- [javascript.info — Arrow functions, the basics](https://javascript.info/arrow-functions-basics)
- [MDN — `Intl.NumberFormat`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)

## 📌 Guided commit

```bash
git add phase-1-javascript/module-2-es6-essentials
git commit -m "Module 2: CryptoDash data layer (destructuring, template literals, spread/rest)"
```
