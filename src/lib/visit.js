// Where this visit came from. The tags of the page a visitor lands on are
// kept for the tab, so a sign-up two pages later is still credited.
const KEY = 'visit';
const TAG = /^(utm_(source|medium|campaign|content|term)|fbclid|gclid|li_fat_id|ttclid|msclkid)$/;

const landed = () => {
  const tags = [...new URLSearchParams(location.search)].filter(([name]) => TAG.test(name));

  return { ...Object.fromEntries(tags), landing_url: location.href, referrer: document.referrer };
};

const stored = () => {
  try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; }
};

const hasTags = () => [...new URLSearchParams(location.search).keys()].some((name) => TAG.test(name));

export function currentVisit() {
  const before = stored();
  if (before && !hasTags()) return before;

  const visit = landed();
  try { sessionStorage.setItem(KEY, JSON.stringify(visit)); } catch { /* private mode */ }

  return visit;
}

// Meta's two browser ids, when its pixel (in Tag Manager) has set them.
export function metaIds() {
  const cookie = (name) => document.cookie.match(`(?:^|; )${name}=([^;]+)`)?.[1];

  return { fbp: cookie('_fbp'), fbc: cookie('_fbc') };
}
