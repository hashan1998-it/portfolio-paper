import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
const floor = (n: number) => ({
  lines: n,
  functions: n,
  branches: n,
  statements: n,
});
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    environment: 'node',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./tests/setup.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['**/*.test.*', '**/*.d.ts'],
      reporter: ['text', 'json', 'lcov'],
      thresholds: {
        ...floor(80),
        'src/features/*/{domain,application}/**/*': floor(90),
        'src/shared/utils/**/*': floor(90),
        'src/**/{validation,security}/**/*': floor(95),
      },
    },
  },
});
