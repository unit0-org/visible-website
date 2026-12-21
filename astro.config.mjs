// @ts-check
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, fontProviders } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config.ts';

const src = (/** @type {string} */ path) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));
// When each story last changed, so search engines come back for the new words.
/** @type {{ id: string; published: string; updated?: string }[]} */
const stories = JSON.parse(readFileSync(new URL('./src/content/stories.json', import.meta.url), 'utf8'));
const changed = new Map(stories.map((story) => [`/stories/${story.id}/`, story.updated ?? story.published]));
/** @param {{ url: string }} item */
const withLastmod = (item) => {
  const day = changed.get(new URL(item.url).pathname);
  return day ? { ...item, lastmod: new Date(day).toISOString() } : item;
};
const woff2 = (/** @type {string} */ path) => `./node_modules/@fontsource-variable/${path}`;

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  // Every page's CSS is a few KB, so it goes in the page: no request blocks the first paint.
  build: { inlineStylesheets: 'always' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Preact stands in for React, so ui-web's few interactive parts cost about 10 KB, not 60.
  integrations: [
    preact({ compat: true }),
    sitemap({ filter: (page) => !site.unlisted.some((path) => page.endsWith(path)), serialize: withLastmod }),
  ],
  // The faces theme.css names. Self-hosted, preloaded, with metric-matched fallbacks (no layout shift).
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Bricolage Grotesque',
      cssVariable: '--face-display',
      fallbacks: ['Arial', 'sans-serif'],
      options: { variants: [{ weight: '200 800', style: 'normal', src: [woff2('bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2')] }] },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--face-sans',
      fallbacks: ['Arial', 'sans-serif'],
      options: { variants: [{ weight: '100 900', style: 'normal', src: [woff2('inter/files/inter-latin-wght-normal.woff2')] }] },
    },
  ],
  vite: {
    resolve: { alias: { '@': src(''), 'next/link': src('shims/next-link.jsx') } },
    // ui-web ships JSX source, so it is compiled with the site.
    ssr: { noExternal: ['@unit0-org/ui-web'] },
    optimizeDeps: { exclude: ['@unit0-org/ui-web'] },
  },
});
