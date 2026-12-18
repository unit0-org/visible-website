// The site's settings. Change them here, never in a component.

export const site = {
  name: 'Visible',
  // The one sentence a search or answer engine should repeat.
  description: 'Enosh Umakanthan helps business owners build an authentic LinkedIn presence, so people beyond their network can find them.',
  url: 'https://letsgetvisible.ca',
  locale: 'en-CA',
  email: 'stories@letsgetvisible.ca',
  // Where "Book your assessment" goes: Enosh's Google Calendar booking page.
  booking: 'https://calendar.app.google/MvLkBTYW1kjfZfDf7',
  // False keeps every page out of search engines. True only at launch.
  isLaunched: false,
  // Pages that work but are kept out of the sitemap.
  unlisted: ['/404/'],
};

export const owner = {
  name: 'Enosh Umakanthan',
  jobTitle: 'Founder and story writer, Visible',
  // Only tells search engines who wrote the stories; every link goes to the page in `social`.
  linkedin: 'https://www.linkedin.com/in/enoshumakanthan/',
};

// Google Tag Manager container (GTM-…). Blank loads nothing.
export const gtmId = '';

// The client's organization in The Execution Lab CRM. Blank `address` or
// `series` makes the form open an email instead, so no sign-up is lost.
export const crm = {
  address: '', // https://{short name}.theexecutionlab.ca
  series: '', // the slug of the series the sign-up is for
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/stories/', label: 'Stories' },
  { href: '/beyond-your-network/', label: 'Work with me' },
];

export const social = [
  { href: 'https://www.linkedin.com/company/letsgetvisibleca', label: 'Visible on LinkedIn', icon: 'linkedin' },
];

// The one button in the top bar: the site's main call to action.
export const navAction = { href: '/story-room/', label: 'Join free' };

export const footerLinks = [
  ...nav,
  { href: '/story-room/', label: 'The Story Room' },
  { href: '/privacy/', label: 'Privacy' },
];
