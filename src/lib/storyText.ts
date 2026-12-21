// A story's paragraphs are plain text, with links written the Markdown way:
// [the words](https://address) or [the words](/stories/sanjay/).
const LINK = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)/g;

export type Part = { text: string; href?: string };

export function toParts(paragraph: string): Part[] {
  const parts: Part[] = [];
  let last = 0;
  for (const match of paragraph.matchAll(LINK)) {
    if (match.index > last) parts.push({ text: paragraph.slice(last, match.index) });
    parts.push({ text: match[1], href: match[2] });
    last = match.index + match[0].length;
  }
  if (last < paragraph.length) parts.push({ text: paragraph.slice(last) });

  return parts;
}

// The words a reader sees: the link's words, not its address.
export const plainText = (paragraph: string) => paragraph.replace(LINK, '$1');

export const isInternal = (href: string) => href.startsWith('/');
