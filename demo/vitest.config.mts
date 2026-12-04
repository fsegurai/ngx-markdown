import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Consumed by the `@angular/build:unit-test` builder (angular.json `runnerConfig` of the demo project).
// The builder sets the Vitest root to the workspace root, so paths are workspace-relative.
// No coverage: the demo suite is an essential smoke check of the built library, not a coverage target.
export default defineConfig({
  resolve: {
    alias: [
      // The demo imports the built library (`ngx-markdown` → `dist/lib`, tsconfig paths), whose primary entry imports
      // its secondary entry by package name (`@fsegurai/ngx-markdown/core`, as ng-packagr requires). The builder keeps
      // that import external, and Vite resolves it from the workspace root, where no package exposes `./core`. Point it
      // at the built core entry, the same file `dist/lib/package.json` `exports["./core"]` names.
      {
        find: /^@fsegurai\/ngx-markdown\/core$/,
        replacement: fileURLToPath(new URL('../dist/lib/fesm2022/fsegurai-ngx-markdown-core.mjs', import.meta.url)),
      },
    ],
  },
  test: {
    // DOM environment for non-browser runs.
    environment: 'jsdom',
    // Spies and mocks are restored after every test.
    restoreMocks: true,
    // Each spec file gets a fresh module graph. Without it, files sharing a worker (e.g. on a 2-core CI agent) reuse
    // modules already imported by an earlier file, and a later `vi.mock` (scrollspy-nav spec) no longer applies.
    isolate: true,
  },
});
