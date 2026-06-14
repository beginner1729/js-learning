import { defineConfig } from 'vite';

// This is a multi-page Vite app: each project has its own index.html "page".
// During `npm run dev` you can open any project by its folder path, e.g.
//   http://localhost:5173/phase-1-javascript/module-1-dom-events/
// The root index.html is a hub that links to every project.
//
// We only list the HTML entry points explicitly for `npm run build`.
// In dev, Vite serves any index.html by its path automatically.
// Paths here are relative to the project root (this config's folder).
export default defineConfig({
  root: '.',
  build: {
    rollupOptions: {
      input: {
        hub: 'index.html',
        p1m1: 'phase-1-javascript/module-1-dom-events/index.html',
        p1m2: 'phase-1-javascript/module-2-es6-essentials/index.html',
        p1m3: 'phase-1-javascript/module-3-array-methods/index.html',
        p1m4: 'phase-1-javascript/module-4-async-fetch/index.html',
        // Module 5's blanks ARE the `export` keywords, and a production build
        // (Rollup) statically verifies every import resolves — so it can't be
        // bundled until you wire those exports up. `npm run dev` serves it fine
        // meanwhile. Once you've completed Module 5, uncomment this line to
        // include it in `npm run build` too:
        // p1m5: 'phase-1-javascript/module-5-modules/index.html',
      },
    },
  },
});
