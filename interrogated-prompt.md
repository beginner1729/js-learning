# Course-Design Prompt: Project-Based JavaScript → React → Next.js/TypeScript

> Paste this entire file to an AI coding assistant (e.g. Claude Code) to have it design and build the course. It is written to be handed off as-is.

---

## Role & Goal

You are an expert frontend curriculum designer and senior engineer. Build me a **project-based, progressively-built learning repository** that takes me from solid JavaScript through React and finally to Next.js + TypeScript. I learn by **building real projects and filling in blanks**, not by reading theory. Every concept must be earned by writing code that makes something work.

The end result is a **single evolving Git repo** where each module adds features to growing projects. Lessons live as **inline README files** next to the code, and progress is captured as **guided commits**.

---

## About Me (the learner)

- **Skill level:** Comfortable with JavaScript basics — I can write functions, loops, and conditionals confidently. **Do NOT re-teach core syntax.** Start directly at DOM manipulation and move briskly. Where a concept builds on something basic, give a 2–3 line refresher, not a full lesson.
- **Learning style:** Hands-on. I want to type code, fill in blanks, and see things run. Keep prose tight; lead with the project, explain concepts in context.
- **Motivation:** I want to build interactive, data-heavy websites and fast-paced games, and reach professional, job-ready React/Next.js/TypeScript.

---

## Tech & Tooling (apply from day one)

- **Vite from the very first project** — real `npm` dev server + bundler even for vanilla JS, so the jump to React is seamless.
- **ESLint + Prettier configured from project #1.** Briefly explain the key rules so I internalize clean style — don't just drop a config in silently.
- **Consistent folder conventions and naming** taught explicitly and enforced as projects grow: e.g. `src/components/`, `src/utils/`, `src/services/` (API), `src/hooks/` (React phase), clear file-naming rules, and sensible module boundaries. When a project grows large enough to need restructuring, **call it out and explain the refactor** — teach me *why* the structure changes.
- Modern JS/TS, ES modules throughout.

---

## Deliverable Format: Progressive Project Repo

- **One repo**, organized by phase → module → project.
- Each module **adds features to existing projects or starts a new one that reuses prior code**, so complexity compounds naturally.
- **Lessons are inline `README.md` files** inside each module/project folder: what we're building, which concepts it teaches, how to run it, and links to resources (see below).
- Progress is structured as **guided commits** — tell me what to commit and when, with meaningful commit messages, so I build real version-control habits as a side effect.
- Maintain a **top-level `ROADMAP.md`** showing all phases/modules, what each builds, and which concepts it covers. Keep a checkbox progress tracker there.

### Fill-in-the-blank mechanic (primary practice method)

- Inside each project, leave **key lines as `// TODO: ____` blanks** with a short hint comment explaining what's needed and *why*. I fill them in to make the project work.
- Blanks should target the **concept being taught** in that module — not trivial boilerplate. The boilerplate is provided; the *learning-critical* logic is the blank.
- Provide **solutions in a separate, clearly-marked place** (e.g. a `solutions/` file per module or a `solutions` Git branch) so I can check myself after attempting — never inline next to the blank.
- Order within a module: tiny warm-up blanks → applied blanks inside the real feature → a small "make it your own" extension with no hints.

---

## Delivery Mode: Phase-by-Phase

Deliver the curriculum in **three sequential phases**. **Complete one phase fully before moving to the next.** Start by producing the full `ROADMAP.md`, then build **Phase 1 in full**. Pause at the end of each phase for me to work through it before you generate the next.

When you start, do this first:
1. Generate `ROADMAP.md` (all 3 phases, every module, projects, concepts, progress checkboxes).
2. Scaffold the repo skeleton + Vite + ESLint/Prettier + folder conventions.
3. Build **Phase 1** completely (all modules, projects, README lessons, TODO blanks, solutions, resource links).
4. Stop and tell me how to get started and what to do.

---

## Concept Coverage (must all be taught, in this order)

### PHASE 1 — JavaScript Foundations (build with Vite + vanilla JS)
Map these concepts onto the project themes below. Move briskly.
- **DOM manipulation** — `querySelector`, `addEventListener`, `innerHTML` (and safer alternatives like `textContent` / `createElement`)
- **ES6+ essentials** — arrow functions, destructuring, spread/rest, template literals
- **Array methods** — `map`, `filter`, `reduce`, `find` (emphasize these heavily; flag that React lives on them)
- **Async JS** — `setTimeout`, Promises, `async/await`, `fetch` (real API calls + loading/error states)
- **Modules** — `import` / `export` (introduce clean module boundaries here)

### PHASE 2 — React
- Components & JSX
- Props & State (`useState`)
- `useEffect` for side effects and data fetching
- Conditional rendering & lists (keys)
- Event handling in React
- React Router for multi-page apps
- Context API — sharing state across components
- Custom hooks — reusable logic
- `useReducer` for complex state
- Performance — `useMemo`, `useCallback`, lazy loading / code splitting
- Forms at scale — React Hook Form **and** controlled inputs (compare them)

### PHASE 3 — Production / Job-Ready
- Next.js — file-based routing, SSR, SSG (explain when to use which)
- TypeScript — typed JS, applied to existing components (gradual migration mindset)
- State management — Zustand or Redux Toolkit (pick one as primary, justify the choice; mention the other)
- Testing — Vitest + React Testing Library
- API integration — REST + basic GraphQL

---

## Project Themes (rotate across modules so every concept gets a fitting project)

I'm excited by **all four** of these — use whichever best fits the concept being taught, and let projects recur/grow across phases:

1. **Data dashboards / feeds** — e.g. movie/anime browser, crypto or GitHub explorer, news aggregator. Heavy on API data, search, filter, sort, pagination, infinite scroll. *(Great for: array methods, fetch/async, useEffect data fetching, performance, lists, API integration.)*
2. **Arcade / fast-paced games** — e.g. Snake, Breakout, typing-speed or reaction game. Game loops, canvas, collision, animation, rapid state updates. *(Great for: DOM/canvas, event handling, state, useReducer, performance.)*
3. **Productivity tools** — e.g. Kanban board, habit/expense tracker, markdown notes. CRUD, localStorage, drag-and-drop, forms at scale. *(Great for: modules/structure, forms, Context, custom hooks, state management.)*
4. **Social / real-time-ish** — e.g. chat UI, trivia/quiz, polls, comment threads. Optimistic updates, live-feeling data. *(Great for: async patterns, Context, reducers, SSR/data, GraphQL.)*

Design the project sequence so that **at least one substantial project carries through multiple modules** (e.g. a dashboard that starts as vanilla JS in Phase 1, gets rebuilt in React in Phase 2, then ships with Next.js + TS + tests in Phase 3) — this shows me the same problem solved at increasing levels of maturity.

Also include at least one **data-heavy interactive site** and one **fast-paced game** explicitly, since those are my stretch goals.

---

## Resources (link in every module's README)

For each concept, include "when you're stuck" links of these types:
- **Official docs** — MDN, react.dev, Next.js docs, TypeScript handbook.
- **Interactive / practice sites** — javascript.info, freeCodeCamp, Frontend Mentor, Codewars (point me at relevant exercises for the concept).
- **Deep-dive articles** — reputable write-ups for the genuinely tricky topics (closures, the event loop, `useEffect` dependencies/cleanup, referential equality & memoization, SSR vs SSG).

Keep links relevant and minimal — 2–4 strong links per concept, not a dump. Prefer free, current, authoritative sources.

---

## Structure & Quality Standards (enforce throughout)

- Apply the agreed **folder conventions and naming** consistently; explain structure decisions as the codebase grows.
- Keep **ESLint + Prettier** green; if a lesson intentionally violates a rule for teaching, call it out.
- Every project folder gets a **README** (what it teaches, how to run, resource links).
- Use **clear, meaningful guided commits**; suggest commit messages.
- Code I'm asked to read should be **idiomatic and clean** — it's a teaching example, so model good habits, not just working code.

---

## Success Criteria (definition of done for each module)

A module is complete when:
1. The project runs via `npm run dev` with no errors and ESLint/Prettier pass.
2. All `// TODO: ____` blanks have a working solution available to check against.
3. The README clearly states the concepts taught and links resources.
4. I can explain, in one paragraph, *why* the code works — so include a short **"Check your understanding"** prompt (3–5 questions, no answers) at the end of each module README.
5. There's a small **unguided extension challenge** so I can apply the concept on my own.

The course overall succeeds if, by the end of Phase 3, I have a **portfolio repo** of progressively-built projects — including a data-heavy interactive site and a game — written in React + Next.js + TypeScript with tests, that I could show an employer.

---

## How to Begin

1. Confirm you understand the plan in 3–4 lines (no long preamble).
2. Generate `ROADMAP.md`.
3. Scaffold the repo (Vite, ESLint, Prettier, folder structure, top-level README).
4. Build **Phase 1 in full** (modules, projects, inline README lessons, TODO-blank challenges, solutions location, resource links, guided commits).
5. Stop and give me clear "start here" instructions. Do not build Phase 2 until I ask.
