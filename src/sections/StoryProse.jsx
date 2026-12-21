import { OutboundTags } from '@unit0-org/ui-web/atoms/OutboundTags';
import { Anchor } from '@unit0-org/ui-web/atoms/Anchor';
import { outbound } from '@/data/outbound';
import { isInternal, toParts } from '@/lib/storyText';

// A link inside the story: one to the site stays in the tab, one that leaves
// opens a new tab, tagged, and followed (a fair link to the person's work).
function Part({ text, href }) {
  if (!href) return text;
  if (isInternal(href)) return <a href={href}>{text}</a>;

  return <Anchor href={href} external placement="story-text">{text}</Anchor>;
}

/** A story's paragraphs, with the links written in them drawn as links. */
export function StoryProse({ paragraphs }) {
  return (
    <OutboundTags {...outbound}>
      <div className="prose">
        {paragraphs.map((paragraph, i) => (
          <p key={i}>{toParts(paragraph).map((part, j) => <Part key={j} {...part} />)}</p>
        ))}
      </div>
    </OutboundTags>
  );
}
