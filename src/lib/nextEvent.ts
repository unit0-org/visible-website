import { crm } from '@/config';
import type { NextEvent } from './eventLabel';

interface Entry { slug: string; nextEvent: NextEvent | null }

// The series' next event from the CRM's public feed, or null: no series
// yet, none scheduled, or the feed did not answer. The page then says the
// date is coming, and the build still goes through.
export async function nextEvent(): Promise<NextEvent | null> {
  if (!crm.address || !crm.series) return null;

  try {
    const response = await fetch(`${crm.address}/api/events-series`, { signal: AbortSignal.timeout(8000) });
    const { series } = (await response.json()) as { series: Entry[] };

    return series.find(({ slug }) => slug === crm.series)?.nextEvent ?? null;
  } catch (error) {
    console.error('nextEvent: the CRM feed did not answer', error);
    return null;
  }
}

export { eventLabel } from './eventLabel';
