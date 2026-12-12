// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL: the address the site lives at (used for links shared to search engines).
// BASE_PATH: only needed if the site is served from a subfolder,
// for example cc-cocina.github.io/world-wide-recipes -> BASE_PATH=/world-wide-recipes
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://world-wide-recipes.pages.dev',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
});
