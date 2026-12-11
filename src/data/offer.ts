// Prices and terms from the Offer Doc, section 05 and 06. CAD, plus GST.
export const assessment = {
  name: 'Story Arc Assessment',
  price: 99,
  meta: 'Start here · 60 minutes',
  sub: 'Find out what your story is before you decide on anything else.',
  includes: [
    { lead: 'A 60-minute conversation', rest: 'with me, about you and your business.' },
    { lead: 'A 2-page story arc report', rest: 'within 3 business days.' },
    { lead: 'Credited in full', rest: 'toward any package.' },
    { lead: 'Your $99 back', rest: 'if you don’t want to continue. Ask within 7 days of the report.' },
  ],
  note: 'You send me 5 photos before we talk.',
};

const STORY = [
  { lead: 'Your personal story,', rest: '7 to 10 pages, from a 90 to 120 minute interview.' },
  { lead: 'A feature article', rest: 'on the Visible LinkedIn page.' },
  { lead: 'Content guidelines', rest: 'for using your story after we finish.' },
];

export const packages = [
  {
    name: 'Authentic Story', price: 399, meta: '3 weeks', sub: 'Your story, written and introduced to the world.',
    includes: [...STORY, { lead: '5 posts', rest: 'written for you, with 5 of your own photos, edited.' }],
  },
  {
    name: 'Topic Authority', price: 1499, meta: '3 months', sub: 'Your story, and a profile and posts that keep telling it.',
    includes: [...STORY, { lead: '24 posts', rest: 'written for you, and 1 collaboration post.' }, { lead: '15 photos', rest: 'from a professional shoot in Vancouver.' }, { lead: 'LinkedIn profile', rest: 'optimized, with email and WhatsApp support.' }],
  },
  {
    name: 'Industry Influence', price: 2999, terms: 'Paid once, or in 2 payments', meta: '6 months', sub: 'The full presence, on LinkedIn and Instagram.',
    includes: [...STORY, { lead: '48 posts', rest: 'written for you, and 3 collaboration posts.' }, { lead: '30 photos', rest: 'from a professional shoot in Vancouver.' }, { lead: 'LinkedIn and Instagram profiles', rest: 'optimized, with email and WhatsApp support.' }, { lead: 'A playbook', rest: 'for keeping your story current.' }],
  },
];

export const guarantee = {
  title: 'If your story isn’t what you expected, you get your money back',
  items: [
    { lead: 'Before you commit:', rest: 'if you don’t want to continue after your story arc report, ask within 7 days and get your $99 back.' },
    { lead: 'After 3 revisions:', rest: 'if the story still doesn’t match the story arc you approved, either of us can stop. Ask within 7 days of the third revision and get back everything you paid beyond the $99. Photography already done isn’t refunded.' },
  ],
};

export const terms = 'Prices are introductory, in Canadian dollars plus GST. Outside Vancouver you get my photo guide and a 15-minute call with the photographer instead of the shoot.';
