import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  test: {
    environment: 'happy-dom',
    include: ['tests/**/*.test.ts'],
    coverage: {
      thresholds: {
        autoUpdate: (value: number) => Math.floor(value),
        lines: 74,
        branches: 79,
        functions: 85,
        statements: 74,
      },
      provider: 'v8',
      include: ['src/contexts/**'],
      reporter: ['text', 'lcov'],
    },
  },
  resolve: {
    alias: {
      '@contexts': resolve(__dirname, './src/contexts'),
      '@apps': resolve(__dirname, './src/apps'),
    },
  },
});
