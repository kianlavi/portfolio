import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages: set `site` and `base` once you know the repo name
  // site: 'https://kianlavi.github.io',
  // base: '/portfolio',
  output: 'static',
  build: {
    format: 'directory',
  },
});
