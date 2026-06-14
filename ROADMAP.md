# ROADMAP

The full journey, phase by phase. Each module builds real projects; many projects
**carry through** multiple modules (and phases) so you see the same problem solved at
increasing levels of maturity.

**Two flagship projects run the whole way:**

- 📊 **CryptoDash** — a data-heavy market dashboard. Vanilla JS (Phase 1) → React
  (Phase 2) → Next.js + TypeScript + tests (Phase 3).
- 🎮 **Reaction Arcade** — fast-paced games. Starts as a reaction-timer in Phase 1,
  grows into a canvas game in React (Phase 2).

Legend: `[ ]` todo · `[x]` done. Check items off as you finish them.

---

## Phase 1 — JavaScript Foundations _(Vite + vanilla JS)_

> Status: **🟢 Built and ready to work through.**

| Module | Project | Concepts taught |
| ------ | ------- | --------------- |
| **1 — DOM & Events** | 🎮 Reaction Timer (game) | `querySelector`, `addEventListener`, `textContent`/`createElement` vs `innerHTML`, classList, dataset, event object |
| **2 — ES6+ Essentials** | 📊 CryptoDash data layer (mock data) | arrow functions, destructuring, spread/rest, template literals, default params |
| **3 — Array Methods** | 📊 CryptoDash: search / filter / sort / stats | `map`, `filter`, `find`, `sort`, `reduce`, method chaining (**the React workhorses**) |
| **4 — Async JS & Fetch** | 📊 CryptoDash: live data | `setTimeout`, Promises, `async/await`, `fetch`, loading & error states, the event loop |
| **5 — Modules & Structure** | 📊 CryptoDash: refactor into modules | `import`/`export`, module boundaries, `services/` `utils/` `components/`, the "why" of structure |

Phase 1 progress:

- [ ] Module 1 — DOM & Events (Reaction Timer)
- [ ] Module 2 — ES6+ Essentials (CryptoDash data layer)
- [ ] Module 3 — Array Methods (search/filter/sort/stats)
- [ ] Module 4 — Async JS & Fetch (live data)
- [ ] Module 5 — Modules & Structure (refactor)

---

## Phase 2 — React _(not built yet — unlocked after you finish Phase 1)_

> Status: **🔒 Planned.** Built on request once Phase 1 is done.

| Module | Project | Concepts taught |
| ------ | ------- | --------------- |
| **6 — Components & JSX** | 📊 CryptoDash, rebuilt in React | components, JSX, props |
| **7 — State & Events** | CryptoDash interactivity | `useState`, event handling, controlled inputs |
| **8 — Effects & Data Fetching** | CryptoDash live data in React | `useEffect`, dependencies, cleanup, loading/error |
| **9 — Lists, Keys & Conditional Rendering** | CryptoDash table/cards | rendering lists, keys, conditional UI |
| **10 — Routing** | CryptoDash multi-page (coin detail) | React Router, params, nested routes |
| **11 — Context & Custom Hooks** | Shared theme / watchlist | Context API, custom hooks (`useFetch`, `useLocalStorage`) |
| **12 — `useReducer` & Game State** | 🎮 Canvas game in React | `useReducer`, refs, game loop, rapid state |
| **13 — Performance** | CryptoDash at scale | `useMemo`, `useCallback`, referential equality, lazy/code-splitting |
| **14 — Forms at Scale** | Watchlist / settings forms | controlled inputs vs React Hook Form (compared) |

Phase 2 progress:

- [ ] Module 6 — Components & JSX
- [ ] Module 7 — State & Events
- [ ] Module 8 — Effects & Data Fetching
- [ ] Module 9 — Lists, Keys & Conditional Rendering
- [ ] Module 10 — Routing
- [ ] Module 11 — Context & Custom Hooks
- [ ] Module 12 — `useReducer` & Game State
- [ ] Module 13 — Performance
- [ ] Module 14 — Forms at Scale

---

## Phase 3 — Production / Job-Ready _(not built yet)_

> Status: **🔒 Planned.** Built on request once Phase 2 is done.

| Module | Project | Concepts taught |
| ------ | ------- | --------------- |
| **15 — Next.js Foundations** | CryptoDash on Next.js | file-based routing, App Router, layouts |
| **16 — Rendering Strategies** | Coin pages: SSR vs SSG vs client | when to use SSR / SSG / ISR / client fetching |
| **17 — TypeScript Migration** | Type the existing components | typed JS, props/state types, gradual migration, generics basics |
| **18 — State Management** | Watchlist store | Zustand (primary) vs Redux Toolkit (compared), justified |
| **19 — Testing** | Test the dashboard | Vitest + React Testing Library, what to test |
| **20 — API Integration** | REST + GraphQL data | REST patterns, basic GraphQL, error/caching strategy |

Phase 3 progress:

- [ ] Module 15 — Next.js Foundations
- [ ] Module 16 — Rendering Strategies
- [ ] Module 17 — TypeScript Migration
- [ ] Module 18 — State Management
- [ ] Module 19 — Testing
- [ ] Module 20 — API Integration

---

## Definition of done (every module)

1. Project runs via `npm run dev` with no errors; `npm run lint` and
   `npm run format:check` pass.
2. Every `// TODO: ____` blank has a working solution to check against in `solutions/`.
3. README states the concepts taught and links 2–4 strong resources.
4. You can explain in a paragraph *why* the code works (README has "Check your
   understanding" prompts).
5. There's an unguided extension challenge to apply the concept yourself.

## The finish line

By the end of Phase 3 you'll have a **portfolio repo** of progressively-built
projects — including a data-heavy interactive dashboard and a game — written in
React + Next.js + TypeScript with tests, that you could show an employer.
