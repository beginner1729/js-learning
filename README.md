# FE Journey — JavaScript → React → Next.js + TypeScript

A single, evolving repository that takes you from solid JavaScript through React and
into production-grade Next.js + TypeScript — **by building real projects and filling
in blanks**, not by reading theory.

You already know JS basics (functions, loops, conditionals). We start at **DOM
manipulation** and move briskly. Every concept is earned by writing code that makes
something work.

## How this repo works

- **One repo, three phases.** Each module adds features to growing projects so
  complexity compounds. See [`ROADMAP.md`](./ROADMAP.md) for the full map and your
  progress checklist.
- **Lessons live inline.** Each module folder has its own `README.md`: what you're
  building, the concepts it teaches, how to run it, "Check your understanding"
  questions, an extension challenge, and 2–4 strong resource links.
- **You fill in the blanks.** Code contains `// TODO: ____` lines with a hint
  explaining *what* is needed and *why*. The surrounding boilerplate is provided; the
  learning-critical logic is yours to write.
- **Solutions are kept separate.** Every module has a `solutions/` folder. Try first,
  then check yourself — never peek at a blank's answer sitting right next to it.
- **Guided commits.** Each README tells you what to commit and suggests a message, so
  you build version-control habits as a side effect.

## Prerequisites

- Node.js 18+ (you have a modern version — check with `node -v`)
- A terminal and a code editor (VS Code recommended)

## Getting started

```bash
npm install        # one time: installs Vite, ESLint, Prettier
npm run dev        # starts the Vite dev server (printed URL, usually :5173)
```

Open the printed URL. The landing page is a **hub** linking to every project. Click a
project to open it, or navigate directly, e.g.
`/phase-1-javascript/module-1-dom-events/`.

### Everyday commands

| Command                | What it does                                        |
| ---------------------- | --------------------------------------------------- |
| `npm run dev`          | Live dev server with hot reload                     |
| `npm run lint`         | ESLint — flags real mistakes (must stay green)      |
| `npm run lint:fix`     | Auto-fix the fixable lint issues                    |
| `npm run format`       | Prettier — formats all code consistently            |
| `npm run format:check` | Verify formatting without changing files            |
| `npm run build`        | Production build of every project                   |

## Tooling, from day one

- **Vite** — the same dev server/bundler you'll use for React, so the jump is seamless.
- **ESLint** — correctness (undeclared vars, `==` vs `===`, dead code). See
  `eslint.config.js`; rules are commented so you learn *why* each exists.
- **Prettier** — formatting (quotes, spacing, line width). See `.prettierrc.json`.
  ESLint and Prettier stay in their lanes; `eslint-config-prettier` keeps them from
  fighting.

## Folder conventions (taught, then enforced)

```
phase-1-javascript/
  module-N-topic/
    README.md              # the lesson
    index.html             # the project's page (a Vite entry point)
    main.js                # your code (with TODO blanks)
    style.css
    data/                  # bundled sample data (when used)
    solutions/             # completed reference versions
```

Within larger projects we introduce `src/components/`, `src/utils/`, and
`src/services/` (and `src/hooks/` in the React phase). When a project grows big enough
to need restructuring, the README **calls out the refactor and explains why**.

## Where you are

Start with **Phase 1 → Module 1**:
[`phase-1-javascript/module-1-dom-events/`](./phase-1-javascript/module-1-dom-events/).
Track everything in [`ROADMAP.md`](./ROADMAP.md).
