import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://ggrowb.github.io';
const rawBase =
  process.env.BASE_PATH !== undefined
    ? process.env.BASE_PATH
    : process.env.GITHUB_ACTIONS
      ? '/ozturkOtoKurtarici'
      : '/';
const base = rawBase === '' ? '/' : rawBase;

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  compressHTML: true,
  vite: {
    build: {
      target: 'esnext',
      cssMinify: true,
    },
  },
});
