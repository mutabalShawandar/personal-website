// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO: set the real domain once registered
export default defineConfig({
  site: 'https://omartrabulsi.de',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'de', locales: { de: 'de-DE', en: 'en-US' } },
      // only real content pages: no language redirect at /, no (noindex) legal pages
      filter: (page) => !/\/(impressum|datenschutz|legal-notice|privacy)\/$/.test(page) && new URL(page).pathname !== '/',
      lastmod: new Date(),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
