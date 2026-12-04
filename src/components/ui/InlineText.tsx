import type { ReactNode } from 'react';

const INLINE_RE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)\s]+\)|\*[^*]+\*)/g;

export function InlineText({ text }: { text: string }) {
  const pieces: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE_RE)) {
    const value = match[0];
    const index = match.index ?? 0;
    if (index > last) pieces.push(text.slice(last, index));

    if (value.startsWith('**')) {
      pieces.push(
        <strong key={index} className="font-semibold text-mist-100">
          {value.slice(2, -2)}
        </strong>,
      );
    } else if (value.startsWith('`')) {
      pieces.push(
        <code key={index} className="inline-code">
          {value.slice(1, -1)}
        </code>,
      );
    } else if (value.startsWith('[')) {
      const linkMatch = value.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        pieces.push(
          <a
            key={index}
            href={linkMatch[2]}
            target="_blank"
            rel="noreferrer"
            className="link-underline"
          >
            {linkMatch[1]}
          </a>,
        );
      } else {
        pieces.push(value);
      }
    } else {
      pieces.push(
        <em key={index} className="text-mist-200">
          {value.slice(1, -1)}
        </em>,
      );
    }
    last = index + value.length;
  }
  if (last < text.length) pieces.push(text.slice(last));
  return <>{pieces}</>;
}
