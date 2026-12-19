// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// https://astro.build/config
export default defineConfig({
  markdown: {
    processor: satteri({ features: { smartPunctuation: false } }),
    shikiConfig: {
      themes: { dark: 'catppuccin-mocha' },
      defaultColor: false,
    },
  },
  vite: {
    build: {
      cssMinify: 'esbuild',
    },
  },
});
