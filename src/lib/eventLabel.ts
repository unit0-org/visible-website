export interface NextEvent { start: string; end?: string | null; timezone: string }

// "Thursday, January 14 at 5:00 p.m., Vancouver time". Read off the feed's
// own local time (2027-01-14T17:00:00-07:00), never worked out from the zone:
// a browser or a Node with old zone data is an hour out, as in BC since it
// stopped changing its clocks in November 2026.
export const eventLabel = ({ start, timezone }: NextEvent) => {
  const local = new Date(`${start.slice(0, 19)}Z`);
  const day = local.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
  const time = local.toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });
  const city = timezone.split('/').pop()?.replaceAll('_', ' ');

  return `${day} at ${time}, ${city} time`;
};
