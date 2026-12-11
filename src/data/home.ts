// From the Offer Doc (December 7, 2026).
export const hero = {
  eyebrow: 'Done-for-you LinkedIn presence for busy owners',
  title: 'Your business has a hero.',
  accent: 'It’s you.',
  lede: 'I interview you, write your story and publish it with you on LinkedIn, so people beyond your network can find you.',
  actions: [
    { href: '/story-room/', label: 'Join The Story Room, free' },
    { href: '/beyond-your-network/', label: 'See how I can help' },
  ],
};

// The last tile of the wall on the fold: the reader's.
export const you = { name: 'You', text: 'Your story goes here.', action: 'Work with me', href: '/beyond-your-network/' };

export const met = {
  eyebrow: 'The heroes so far',
  title: 'Everyone I sit down with is the hero of a story',
  intro: 'They’re business owners like you, and there’s a person behind each business. My job is to make that person visible.',
  highlight: 'the hero of a story',
  photosLabel: 'Twelve selfies of Enosh, each with a business owner',
};

export const problem = {
  eyebrow: 'Sound familiar?',
  title: 'You post, and the same people see it',
  intro: 'You have years of work behind you. Your LinkedIn doesn’t show it yet.',
};

// An example, invented: the same owner, before and after. No likes or views
// are drawn, since they would read as a result.
export const posts = {
  before: {
    label: 'Before', author: 'You', role: 'Business owner',
    lines: ['🚀 Exciting news! We’re passionate about quality and committed to excellence.', 'Contact us today to learn more!', '#SmallBusiness #Quality #Excellence'],
    banner: 'QUALITY. SERVICE. EXCELLENCE.',
  },
  after: {
    label: 'After', author: 'You', role: 'Business owner',
    lines: ['My first winter in business, I had one client and a van that wouldn’t start.', 'So I walked to the job, with my tools in a backpack.', 'She opened the door, looked at the snow on my boots and said: “You came.”', 'I’ve built the whole company on those two words.'],
  },
  note: 'An example, to show the difference. Your post comes from your own story.',
};

export const steps = {
  eyebrow: 'How it works',
  title: 'You talk. I write.',
  intro: 'After we talk, it takes you a few minutes a week.',
  items: [
    { lead: 'We find your story.', rest: '60 minutes together, then a 2-page report.' },
    { lead: 'I interview you.', rest: '90 to 120 minutes on where you came from and what you’ve built.' },
    { lead: 'I write it.', rest: 'Your personal story, 7 to 10 pages, yours to use.' },
    { lead: 'We publish it.', rest: 'A feature article and posts in your voice. You approve them.' },
  ],
};

export const room = {
  eyebrow: 'The Story Room',
  title: 'Turn your years in business into a story people remember',
  intro: 'A free workshop for business owners: two Zoom calls, two weeks apart. You leave with the outline of your own story.',
  action: { href: '/story-room/', label: 'Join The Story Room' },
};
