import { defineConfig } from 'vite';

export default defineConfig({
  // The site is served from the domain root (https://alexkremer.eu/).
  base: '/',
  build: {
    target: 'es2022',
  },
});

