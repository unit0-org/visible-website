import { fromStore } from '@/lib/store';

// Each offer's name, price and store page come from Visible's CRM (its
// slug is the first argument); the words around them are the site's, from
// the Offer Doc, section 05 and 06. CAD, GST included (Enosh, December
// 2026): the page never says "plus GST".
export const priceUnit = 'CAD including GST';
const assessmentOffer = await fromStore('story-arc-assessment', {
  meta: 'Start here · 60 minutes',
  sub: 'Find the story worth sharing.',
  includes: [
    { lead: 'A 60-minute conversation', rest: 'with me.' },
    { lead: 'A 2-page story arc report', rest: 'within 3 business days you can use to build your own story.' },
    { lead: 'Credited in full', rest: 'toward any package you choose.' },
  ],
  note: 'You send me 5 photos before we talk.',
});
// The refund is what was paid: the CRM's price, on sale or not.
export const assessment = {
  ...assessmentOffer,
  includes: [
    ...assessmentOffer.includes,
    { lead: `Your $${assessmentOffer.price} back`, rest: 'if you do not wish to go further. Request it within 7 days of receiving the report.' },
  ],
};

// In every package: said in full once, in a box above the packages.
export const everyPackage = [
  { lead: 'Your personal story,', rest: '7-10 pages, from a 90-120 minute interview.' },
  { lead: 'A feature article', rest: 'on Visible’s website and official LinkedIn page.' },
  { lead: 'Content guidelines', rest: 'for using your story after we finish.' },
];
// Each package's button, to its Apply page in the CRM's store: Enosh
// approves before anyone pays.
export const packagesAction = 'Apply';
// Said again at the top of each package, so a card read alone shows it all.
export const everyPackageNote = 'Includes your personal story, feature article and content guidelines, plus:';

export const packages = await Promise.all([
  {
    // Lists what every package holds too, so $399 is not read as the price of 5 posts.
    id: 'beyond-your-network-authentic-story', meta: '3 weeks', sub: 'Your story, written and introduced to the world.', listsShared: true,
    includes: [{ lead: '5 posts', rest: 'written for you, with 5 of your own photos, edited.' }],
    // Enosh, December 2026: the shoot is in the other packages' price, an add-on here.
    addOn: { lead: 'Add a professional photoshoot in Metro Vancouver:', rest: '5 photos, $350 including GST.' },
  },
  {
    id: 'beyond-your-network-topic-authority', isFeatured: true, meta: '3 months', sub: 'Your story, and a profile and posts that keep telling it.',
    includes: [{ lead: '24 posts', rest: 'written for you, and 1 collaboration post.' }, { lead: '15 photos', rest: 'from a professional shoot in Metro Vancouver, included.' }, { lead: 'LinkedIn profile', rest: 'optimized, with email and WhatsApp support.' }],
  },
  {
    id: 'beyond-your-network-industry-influence', terms: 'Paid once, or in 2 payments', meta: '6 months', sub: 'The full presence, on LinkedIn and Instagram.',
    includes: [{ lead: '48 posts', rest: 'written for you, and 3 collaboration posts.' }, { lead: '30 photos', rest: 'from a professional shoot in Metro Vancouver, included.' }, { lead: 'LinkedIn and Instagram profiles', rest: 'optimized, with email and WhatsApp support.' }, { lead: 'A playbook', rest: 'for keeping your story current.' }],
  },
].map(({ id, ...words }) => fromStore(id, words)));

export const guarantee = {
  title: 'If your story isn’t what you expected,\nyou get your money back',
  items: [
    { lead: 'Before you commit:', rest: `if you don’t want to continue after your story arc report, ask within 7 days and get your $${assessment.price} back.` },
    { lead: 'After 3 revisions:', rest: `if the story still doesn’t match the story arc you approved, either of us can stop. Ask within 7 days of the third revision and get back everything you paid beyond the $${assessment.price}. Photography already done isn’t refunded.` },
  ],
};

