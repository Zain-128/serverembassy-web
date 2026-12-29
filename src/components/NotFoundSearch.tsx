"use client";

import { Search } from "lucide-react";
import { usePathname } from "next/navigation";

/**
 * Guess what the visitor was looking for from the broken URL.
 * Product slugs usually start AND end with the part number
 * ("071-000-472-emc-400watts-power-supply-...-071-000-472"), so the longest
 * run of words that is both prefix and suffix is the part number. Otherwise
 * fall back to the first few words of the slug.
 */
export function guessQuery(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  const slug = decodeURIComponent(parts[parts.length - 1] ?? "");
  if (!slug || parts.length < 2) return "";
  const words = slug.split("-").filter(Boolean);
  for (let n = Math.min(4, Math.floor(words.length / 2)); n >= 1; n--) {
    const head = words.slice(0, n).join("-");
    if (head.length >= 4 && head === words.slice(-n).join("-")) return head.toUpperCase();
  }
  return words.slice(0, 4).join(" ");
}

export default function NotFoundSearch() {
  const pathname = usePathname() ?? "";
  const guess = guessQuery(pathname);

  return (
    <div className="mt-7 max-w-2xl">
      <form action="/shop" method="get" role="search" className="flex overflow-hidden rounded-xl bg-white shadow-[0_18px_48px_rgba(0,0,0,0.35)]">
        <label htmlFor="nf-q" className="sr-only">
          Search by part number, brand or product
        </label>
        <input
          id="nf-q"
          name="q"
          type="search"
          defaultValue={guess}
          placeholder="Part number, brand or product (e.g. 872505-001)"
          className="min-w-0 flex-1 px-4 py-3.5 text-sm text-[#101b2d] outline-none placeholder:text-[#52627a] sm:text-base"
        />
        <button
          type="submit"
          className="flex items-center gap-2 bg-[#0066ff] px-5 text-sm font-bold text-white transition hover:bg-[#0052cc]"
        >
          <Search size={18} aria-hidden /> Search
        </button>
      </form>
      {guess ? (
        <p className="mt-2.5 text-xs text-white/60">
          We filled in <span className="font-semibold text-white/90">{guess}</span> from the link you followed. Edit it or search for something else.
        </p>
      ) : null}
    </div>
  );
}
