import type { BlogBlock } from "@/lib/blog/types";
import { headingId } from "@/lib/blog";
import RichText from "./RichText";

export default function ArticleBody({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="space-y-5 text-[17px] leading-relaxed text-ink/90">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return (
              <p key={i}>
                <RichText text={block.text} />
              </p>
            );
          case "h2":
            return (
              <h2
                key={i}
                id={block.id ?? headingId(block.text)}
                className="scroll-mt-28 pt-4 font-display text-2xl font-bold tracking-tight text-navy"
              >
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="pt-2 font-display text-lg font-semibold text-navy">
                {block.text}
              </h3>
            );
          case "ul":
          case "ol": {
            const ListTag = block.type;
            return (
              <ListTag
                key={i}
                className={`space-y-2 pl-6 ${block.type === "ul" ? "list-disc" : "list-decimal"} marker:text-brand`}
              >
                {block.items.map((item, j) => (
                  <li key={j}>
                    <RichText text={item} />
                  </li>
                ))}
              </ListTag>
            );
          }
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-2xl border border-line bg-white">
                <table className="w-full min-w-[520px] text-left text-sm">
                  {block.caption ? (
                    <caption className="px-4 pt-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                      {block.caption}
                    </caption>
                  ) : null}
                  <thead>
                    <tr className="border-b border-line">
                      {block.head.map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 font-semibold text-navy">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className="border-b border-line/60 last:border-0">
                        {row.map((cell, c) => (
                          <td key={c} className="px-4 py-3 align-top text-ink/85">
                            <RichText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "callout":
            return (
              <aside key={i} className="rounded-2xl border border-brand/20 bg-brand-soft p-5">
                <p className="font-display text-sm font-bold uppercase tracking-wider text-brand">
                  {block.title}
                </p>
                <p className="mt-2 text-[16px] text-ink/90">
                  <RichText text={block.text} />
                </p>
              </aside>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
