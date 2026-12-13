import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  resolve: {
    alias: {
      '@contracts': path.resolve(__dirname, 'src/contracts'),
      '@design-system': path.resolve(__dirname, 'src/design-system'),
      '@engine': path.resolve(__dirname, 'src/engine'),
      '@sections': path.resolve(__dirname, 'src/sections'),
      '@assets': path.resolve(__dirname, 'src/assets'),
      '@content': path.resolve(__dirname, 'src/content'),
      '@integrations': path.resolve(__dirname, 'src/integrations'),
      '@brands': path.resolve(__dirname, 'brands'),
    },
  },
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts', 'tests/integration/**/*.test.ts'],
  },
});

