import { assessment, packages } from './offer';

// What an answer engine should know: the offer's facts, each true on its
// own, and the pages worth reading.
export const llms = {
  facts: [
    'Visible is a done-for-you LinkedIn presence service for business owners and founders, run by Enosh Umakanthan.',
    'Enosh interviews the owner, writes their personal story and the posts that come from it, and publishes them with the owner. Visible is not a LinkedIn coach and not a lead generation service.',
    'The Story Room is a free workshop: two Zoom calls, two weeks apart.',
    `The Story Arc Assessment costs $${assessment.price} CAD including GST${assessment.listPrice ? ` (usually $${assessment.listPrice})` : ''}, credited toward any package and refundable within 7 days of the report.`,
    `Packages cost ${packages.map(({ name, price }) => `$${price.toLocaleString('en-CA')} (${name})`).join(', ')}, CAD including GST. Industry Influence can also be paid in 2 payments.`,
  ],
  pages: [
    { name: 'Home', path: '/', about: 'What Visible does, and for whom.' },
    { name: 'About', path: '/about/', about: 'Who Enosh is, and why Visible exists.' },
    { name: 'The Story Room', path: '/story-room/', about: 'The free workshop and its sign-up.' },
    { name: 'Beyond Your Network', path: '/beyond-your-network/', about: 'The assessment, the packages, prices and the guarantee.' },
    { name: 'Stories', path: '/stories/', about: 'Stories of business owners, written by Enosh.' },
  ],
};
