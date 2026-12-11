// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig, fontProviders } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config.ts';

const src = (/** @type {string} */ path) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));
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
    sitemap({ filter: (page) => !site.unlisted.some((path) => page.endsWith(path)) }),
  ],
  // The faces theme.css names. Self-hosted, preloaded, with metric-matched fallbacks (no layout shift).
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Montserrat',
      cssVariable: '--face-sans',
      fallbacks: ['Arial', 'sans-serif'],
      options: { variants: [{ weight: '100 900', style: 'normal', src: [woff2('montserrat/files/montserrat-latin-wght-normal.woff2')] }] },
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--face-mono',
      fallbacks: ['monospace'],
      options: { variants: [{ weight: '100 800', style: 'normal', src: [woff2('jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')] }] },
    },
  ],
  vite: {
    resolve: { alias: { '@': src(''), 'next/link': src('shims/next-link.jsx') } },
    // ui-web ships JSX source, so it is compiled with the site.
    ssr: { noExternal: ['@unit0-org/ui-web'] },
    optimizeDeps: { exclude: ['@unit0-org/ui-web'] },
  },
});
