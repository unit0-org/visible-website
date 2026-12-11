import { site } from '@/config';

// What links leaving the site are tagged with, and what counts as the site.
export const outbound = { source: new URL(site.url).hostname, own: [new URL(site.url).hostname] };
