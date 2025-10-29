import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.ts', 'src/**/*.tests.tsx'],
    exclude: ['**/node_modules/**', '**/dist/**', './tests/**'],
  },
});