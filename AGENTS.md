# Visible website

Static Astro site on Cloudflare Workers, built with the `client-website`
skill. Pages are drawn at build time; only the phone menu and the sign-up
form load a script.

- **Content** is in `src/data/` (words), `src/config.ts` (settings, links,
  CRM, tag manager) and `src/content/stories.json`: one
  short extract per story. `sample` ones hold a place in words that say so ("goes here"): never make up a life for a real
  person or put a real face on an invented one;
  they never show on a launched site or beside a real story.
- **Every story change goes through the `add-story` skill**
  (`.claude/skills/add-story/SKILL.md`): adding, editing, publishing or
  taking down a story, whether Enosh asks or anyone else does, however
  small the change. Never edit `stories.json` or a story's photo by hand.
- **Stories are the site's search content**: original pages Google indexes,
  that bring visitors, link to each other and earn links back. Their SEO is
  built in once, for all of them: `Seo.astro` (previews, article dates),
  `src/lib/storySchema.ts` (Article, Person), the share card with the
  person's photo (`src/pages/og/`), the sitemap's `lastmod`, the feed's full
  extract, and links written in a story's text as `[words](address)`. Change
  it there, never for one story; `pnpm build` fails a story page without it.
- **Every claim, price and promise comes from the client's Deliverables**
  (Offer Doc, Pipeline). Never invent a result, a number or a quote.
- **Design system:** "Visible · Official", https://claude.ai/artifact/CZSCTJLFoeqc7DyzUraFNV (option 1, Marcela, 11 December 2026). Read it before changing how
  anything looks or sounds.
- **Look:** `src/styles/theme.css` is the only file that names a colour or
  typeface. Build with `@unit0-org/ui-web`
  (`node_modules/@unit0-org/ui-web/COMPONENTS.md`) first, then
  `src/sections/`. A part any site could use belongs in ui-web, by PR.
- **Structure, style and behaviour** in separate files: `Thing.jsx`,
  `Thing.module.css`, `useThing.js`. Small files; `pnpm check` enforces it.
- **A component is static unless a visitor interacts with it.** Only then
  does it get a `client:` directive, in an `.astro` file.
- **Every page** goes through `Base.astro` with its own title, description
  and structured data that matches what the page shows.
- **Privacy:** a new form field, tag or outside service changes
  `src/pages/privacy.astro` in the same PR, tags added inside Tag Manager too.
- **Ship by pull request, every change, without asking.** Once checks pass,
  branch from the latest `origin/main`, commit, push and open the PR. Never
  merge it: a merge to `main` publishes.

Commands: `pnpm dev`, `pnpm check`, `pnpm build` (also checks every page),
`pnpm preview`, `pnpm deploy:preview`. `STORIES=review pnpm build` also draws
stories still waiting for a yes.
