import type { BlogBlock, BlogPost } from "./types";
import { BLOG_POSTS } from "@/content/blog";

export type { BlogPost } from "./types";

export const BLOG_AUTHOR = "Power Line Devices Editorial Team";

/** Newest first. */
export function getAllPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

/** Up to `n` other posts, preferring ones that share a shop category or brand. */
export function getRelatedPosts(post: BlogPost, n = 3): BlogPost[] {
  const cats = new Set(post.categories.map((c) => c.slug));
  const brands = new Set(post.brands);
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score:
        p.categories.filter((c) => cats.has(c.slug)).length * 2 +
        p.brands.filter((b) => brands.has(b)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map(({ p }) => p);
}

export function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

export function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function postWordCount(post: BlogPost) {
  const text = (b: BlogBlock): string => {
    switch (b.type) {
      case "ul":
      case "ol":
        return b.items.join(" ");
      case "table":
        return [...b.head, ...b.rows.flat()].join(" ");
      case "callout":
        return `${b.title} ${b.text}`;
      default:
        return b.text;
    }
  };
  const all = [...post.body.map(text), ...post.faqs.map((f) => `${f.question} ${f.answer}`)].join(" ");
  return plainText(all).split(/\s+/).filter(Boolean).length;
}

export function readMinutes(post: BlogPost) {
  return Math.max(1, Math.round(postWordCount(post) / 230));
}

export function tocFor(post: BlogPost) {
  return post.body
    .filter((b): b is Extract<BlogBlock, { type: "h2" }> => b.type === "h2")
    .map((b) => ({ id: b.id ?? headingId(b.text), text: b.text }));
}

export function formatPostDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
