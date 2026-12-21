import { resolve } from 'node:dns';
import swc from 'unplugin-swc';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    root: './',
    environment: 'node',
    include: ['src/**/*.spec.ts'],
  },
  resolve: {
    tsconfigPaths: true
  },
  plugins: [
    swc.vite({
      module: { type: 'es6' },
    }),
  ],
});