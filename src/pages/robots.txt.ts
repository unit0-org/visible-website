import { site } from '@/config';

// Before launch nothing is indexed, by each page's own noindex: a crawler has
// to be let in to read it. AI crawlers are welcome like any other.
export const GET = () => new Response(
  `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site.url)}\n`);
