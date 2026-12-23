import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: { port: 5188, strictPort: true },
  preview: { port: 5189, strictPort: true },
  worker: { format: 'es' },
  build: { target: 'es2022', chunkSizeWarningLimit: 1500 },
});
