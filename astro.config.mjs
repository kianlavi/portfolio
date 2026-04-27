import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://kianlavi.github.io',
  base: '/portfolio/',
  output: 'static',
  build: {
    format: 'directory',
  },
});
