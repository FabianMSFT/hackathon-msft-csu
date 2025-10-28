import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 4300,
    host: '0.0.0.0', // Required for GitHub Codespaces port forwarding
    open: false, // Don't auto-open in Codespaces
  },
  build: {
    target: 'es2022',
    outDir: 'dist',
    sourcemap: true,
    minify: 'esbuild',
  },
  optimizeDeps: {
    include: ['pixi.js'],
  },
  resolve: {
    extensions: ['.ts', '.js', '.json'],
  },
});
