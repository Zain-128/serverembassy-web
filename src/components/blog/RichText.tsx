import Link from "next/link";
import type { ReactNode } from "react";

// Tokenises [label](href) links and **bold** runs. Anything else is plain
// text, so post content can never inject HTML.
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export default function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    if (m[1] && m[2]) {
      const href = m[2];
      const external = /^https?:\/\//.test(href);
      out.push(
        external ? (
          <a
            key={key++}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand underline decoration-brand/30 underline-offset-2 hover:decoration-brand"
          >
            {m[1]}
          </a>
        ) : (
          <Link
            key={key++}
            href={href}
            className="font-semibold text-brand underline decoration-brand/30 underline-offset-2 hover:decoration-brand"
          >
            {m[1]}
          </Link>
        ),
      );
    } else if (m[3]) {
      out.push(
        <strong key={key++} className="font-semibold text-navy">
          {m[3]}
        </strong>,
      );
    }
    last = start + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
