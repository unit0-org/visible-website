---
name: add-story
description: Add, update or take down a founder story on the Visible website (the Stories page, the story cards on the home page, and each story's own page). Use this whenever Enosh, or anyone working on this site, wants to put a new story online, paste in a story he wrote, change a story's words, title or photo, publish a story that was waiting, or remove one, even if he just says "here's Sanjay's story" or "can you put this up".
---

# Add a story to the Visible website

Enosh writes true stories of business owners. This skill puts one on the
site so that every story looks and reads the same: one entry in
`src/content/stories.json`, one photo in `src/assets/photos/heroes/`. The
pages, the home cards, the share picture and the feed are all drawn from
those two things, so nothing else needs to change.

**Every change to a story goes through this skill**, however small: a
typo, a new photo, publishing one that was waiting, taking one down.

The stories are the site's search content: each page is meant to be found
on Google, shared on LinkedIn, linked from the person's own site and linked
to the other stories. The page does the technical part (search tags, link
previews, structured data) on its own; this skill makes sure each story
gives it the right words and links.

Enosh is a writer, not a developer. Talk to him in plain words, show him
the story as it will appear, and do the technical steps yourself.

## 1. Gather what you need

Ask only for what is missing. He may paste everything at once.

| What | Rule |
|---|---|
| The story | His text: the opening, or the whole thing |
| Title | 70 characters at most, sentence case |
| Summary | 70–160 characters: two lines that make someone want to read it. It is what Google and LinkedIn show under the title, so it names the person and what they do |
| Name, role | Full name and role, e.g. "Sanjay Patel", "Founder, Patel Bakery" |
| Company, website, LinkedIn | Ask for each. The website matters most: the story links to it, which is why the person will gladly link back to the story |
| Topics | 1 to 3 plain subjects the story is about, in the words people search with ("immigrant founders", "technical writing"); only what the story is about |
| Photo | A picture of the person, theirs to give |
| Their yes | Did the person agree to this text and photo going online? |
| Full story link | Optional: where the rest can be read (a LinkedIn post, an article) |
| Date | The day it goes up, unless he says otherwise |

**The words are his and the person's.** Never add a fact, a quote, a number
or a feeling that isn't in what he gave you. If a field is missing, ask; if
it is too long, shorten it by cutting, and show him the cut before saving.
Keep his curly apostrophes (’) and quotes (“ ”), as the other stories do.

## 2. The extract: 200 words at most

The site shows a short extract, not the whole story, on purpose: it reads
in a minute and ends where the reader wants to know what happens next.

- If he gave a longer story, propose where to stop: a moment of tension or
  a turn, never a conclusion. Cut, don't rewrite. Offer the cut to him.
- Split it into paragraphs as he wrote them, one string per paragraph.
- If there is a full story somewhere, put its address in `fullStory`; the
  page then ends with a "Read the full story" button.

### Links in the text

A link is written in the paragraph as `[the words](address)`, and the page
draws it as a real link:

- `[Patel Bakery](https://patelbakery.ca/)`: the person's business, the
  first time the story names it, if he gave the website.
- `[Andrew Woods](/stories/andrew/)`: another Visible story, when the text
  names someone who has one. Links between stories are what help Google
  find and rank all of them.
- Link words that say where the link goes; never "click here".

Only link what the text already says: never add words to make room for a
link. One or two links in an extract is plenty. `pnpm build` fails if a
link to the site leads nowhere.

## 3. The photo

```sh
pnpm stories:photo /path/to/picture.jpg <id>
```

It crops to the same portrait shape as every other story (720×900), keeps
the face in frame and saves it as `src/assets/photos/heroes/<id>.jpg`.
Look at the result (open the file) and tell him if the crop cut something
important; if so, ask for another picture rather than stretching this one.

Write the alt text yourself, in one plain sentence of what the photo shows:
who, doing what, where ("Sanjay smiling, arms crossed, in front of a bakery
counter"). No "photo of", no opinions.

## 4. The entry

The `id` is the person's first name in lowercase with hyphens (`sanjay`,
`ana-maria`); if two people share a name, add the surname. It becomes the
address: `/stories/sanjay/`.

```json
{
  "id": "sanjay",
  "title": "…",
  "summary": "…",
  "status": "published",
  "published": "2026-12-11",
  "topics": ["…"],
  "person": { "name": "Sanjay Patel", "role": "Founder, …", "company": "…", "website": "https://…", "linkedin": "https://…" },
  "photo": { "src": "../assets/photos/heroes/sanjay.jpg", "alt": "…" },
  "extract": ["First paragraph.", "Second paragraph."],
  "fullStory": "https://…"
}
```

Leave out any optional field he didn't give (`company`, `website`,
`linkedin`, `fullStory`, `topics`) rather than writing an empty one.

**Status:**
- `published` only when he confirms the person said yes to the text and
  the photo. Ask him directly if he hasn't said it.
- `review` otherwise. The story is saved but stays off the live site until
  it is switched to `published`.
- Never `sample`. Those are placeholders from before the first real
  stories. They disappear on their own once one story is published; when
  you add someone's real story, delete their `sample-<name>` entry too.

To **change** a story, edit its entry in place and keep its `id` (changing
it breaks links people shared). Add `"updated": "<today>"` for a change to
the words. To **take one down**, set it back to `review`, or delete the
entry and its photo if he wants it gone for good.

## 5. Check it

```sh
pnpm check     # catches a title, summary or extract over its limit
pnpm build     # draws every page and checks them
STORIES=review pnpm dev   # then open http://localhost:4321/stories/<id>/
```

`STORIES=review` shows stories still in review, so he can see his story
before the person's yes arrives. Without it, only `published` ones show.

If `pnpm check` complains about a length, shorten (show him), don't work
around the rule. Then show him the page and the home page's story cards,
and ask if it reads right.

## 6. Send it

A merge to `main` puts it online, so never push to `main` directly.

1. A branch named `story/<id>`.
2. A commit that says what changed ("Sanjay’s story").
3. A pull request. In its description: the title, whether the person said
   yes, and the address the story will have.

Tell Enosh the story goes live once the pull request is merged. Then
suggest he send the person its address, asking them to:

- share it on LinkedIn (the preview shows the title and their photo), and
- link to it from their own website, or add it to their LinkedIn
  profile's Featured section.

Each of those links brings readers and tells Google the story matters.

## What not to do

- Don't change how stories look (`src/sections/`, `src/pages/stories/`,
  `src/styles/`) to fit one story. Every story uses the same layout, which
  is the point. If something truly doesn't fit, tell him and leave it to
  the people who build the site.
- Don't put anyone's photo or name up without their yes, and never use a
  photo of someone other than the person in the story.
- Don't touch the other stories unless he asks.
