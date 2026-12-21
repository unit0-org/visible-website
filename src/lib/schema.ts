import { owner, site, social } from '@/config';

// Structured data builders. Mark up only what the page shows.
export const url = (path = '/') => new URL(path, site.url).href;

const ORGANIZATION = { '@id': url('/#organization') };
const OWNER = { '@id': url('/#owner') };
const present = (list: string[]) => list.filter(Boolean);

export const organizationSchema = () => ({
  '@type': 'Organization',
  ...ORGANIZATION,
  name: site.name,
  url: url(),
  description: site.description,
  logo: url('/logo.png'),
  email: site.email,
  founder: OWNER,
  sameAs: social.map((link) => link.href),
});

export const ownerSchema = () => ({
  '@type': 'Person',
  ...OWNER,
  name: owner.name,
  url: url('/about/'),
  jobTitle: owner.jobTitle,
  worksFor: ORGANIZATION,
  sameAs: present([owner.linkedin]),
});

export const aboutSchema = (path: string) => ({
  '@type': 'AboutPage', url: url(path), mainEntity: OWNER, isPartOf: { '@id': url('/#website') },
});

export const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': url('/#website'),
  name: site.name,
  url: url(),
  inLanguage: site.locale,
  publisher: ORGANIZATION,
});

type Crumb = { name: string; path: string };
export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(({ name, path }, i) => ({
    '@type': 'ListItem', position: i + 1, name, item: url(path),
  })),
});

type Faq = { q: string; answer: { text: string }[][] };
const answerText = ({ answer }: Faq) =>
  answer.map((paragraph) => paragraph.map((part) => part.text).join('')).join(' ');
export const faqSchema = (items: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question', name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: answerText(item) },
  })),
});

// `priceUntil`: when a sale price ends, from the CRM.
type Offer = { name: string; price: number; currency?: string; priceUntil?: string };
type Service = { name: string; description: string; path: string; offers: Offer[] };
export const serviceSchema = ({ name, description, path, offers }: Service) => ({
  '@type': 'Service', name, description, url: url(path), provider: ORGANIZATION,
  offers: offers.map((offer) => ({
    '@type': 'Offer', name: offer.name, price: offer.price,
    priceCurrency: offer.currency ?? 'CAD', url: url(path),
    ...(offer.priceUntil && { priceValidUntil: offer.priceUntil }),
  })),
});

type Online = { name: string; description: string; path: string; start: string; end?: string | null };
export const eventSchema = ({ name, description, path, start, end }: Online) => ({
  '@type': 'Event', name, description, startDate: start, ...(end && { endDate: end }),
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
  location: { '@type': 'VirtualLocation', url: url(path) },
  organizer: ORGANIZATION, isAccessibleForFree: true,
});

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
export const refs = { organization: ORGANIZATION, owner: OWNER };
