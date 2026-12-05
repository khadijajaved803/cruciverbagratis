import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The prerender step runs the built bundle inside jsdom, where the
    // modulepreload polyfill's fetch() calls would hit file:// URLs and
    // fail. Modern browsers handle modulepreload natively.
    modulePreload: { polyfill: false },
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, '.'),
    },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
});
