import { defineConfig } from 'vite';

// Chemins relatifs : le site marche aussi bien en local que sur
// GitHub Pages (https://pa2claude.github.io/Pa2Fleurs/).
export default defineConfig({
  base: './',
  build: {
    // Three.js pèse ~500 ko : pas la peine d'avertir à chaque build.
    chunkSizeWarningLimit: 900,
  },
});
