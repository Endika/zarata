import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  test: {
    environment: 'happy-dom',
    include: ['src/**/__tests__/**/*.test.ts'],
    coverage: {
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
