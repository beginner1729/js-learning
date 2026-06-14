import js from '@eslint/js';
import globals from 'globals';
import prettier from 'eslint-config-prettier';

// ESLint "flat config" (ESLint 9+). Read top-to-bottom: later objects
// override earlier ones. We keep the rule set small and opinionated so the
// feedback is about *real mistakes*, not noise.
export default [
  // Don't lint generated or vendored code.
  { ignores: ['dist/**', 'node_modules/**'] },

  // Start from ESLint's recommended rules (catches genuine bugs:
  // undeclared variables, unreachable code, etc.).
  js.configs.recommended,

  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest', // allow modern syntax (optional chaining, etc.)
      sourceType: 'module', // we use ES modules (import/export) everywhere
      globals: { ...globals.browser }, // window, document, fetch, console...
    },
    rules: {
      // An unused variable is usually a typo or dead code. Warn (don't error)
      // so half-finished TODO files still run while you learn.
      'no-unused-vars': 'warn',
      // Always use `const`/`let`; `var` has confusing scoping.
      'no-var': 'error',
      // Prefer `const` when a binding is never reassigned — signals intent.
      // A *warning* (not error) so half-finished TODO files — where a `let`
      // isn't reassigned *yet* — still lint clean while you work.
      'prefer-const': 'warn',
      // `===` not `==`: avoids surprising type coercion (e.g. 0 == '').
      eqeqeq: ['error', 'always'],
      // console.log is fine in a learning repo.
      'no-console': 'off',
    },
  },

  // MUST be last: turns off any stylistic rules that would fight Prettier.
  // ESLint = correctness, Prettier = formatting. They stay in their lanes.
  prettier,
];
