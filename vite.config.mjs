import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  oxc: { jsx: { runtime: 'automatic' } },
  server: { port: 4100, strictPort: true },
  test: {
    coverage: {
      provider: 'v8',
      include: ['src/reducers/**/*.js'],
      reporter: ['text', 'html'],
      thresholds: { lines: 85, statements: 85 }
    }
  }
});
