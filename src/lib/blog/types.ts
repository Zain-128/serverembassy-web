/**
 * Blog content model. Posts live in src/content/blog/*.ts as plain data
 * (no CMS, no markdown dependency) so they are statically rendered, type
 * checked, and reviewed in pull requests like any other code.
 *
 * Inline formatting inside any text string:
 *   [label](/internal/path)  or  [label](https://external.example)  -> link
 *   **bold**                                                       -> <strong>
 */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "callout"; title: string; text: string };

export type BlogFaq = { question: string; answer: string };

export type BlogSource = { title: string; url: string };

export type BlogPost = {
  slug: string;
  /** <title> tag (template appends " | Power Line Devices"); keep under ~60 chars. */
  metaTitle: string;
  /** Visible H1; can be longer and more conversational than metaTitle. */
  title: string;
  /** Meta description; 140-160 chars, leads with the primary keyword. */
  description: string;
  /** Card / listing summary. */
  excerpt: string;
  /** ISO date (YYYY-MM-DD). */
  datePublished: string;
  dateModified?: string;
  /** Topic label shown on the card, e.g. "Server Memory". */
  topic: string;
  /** Primary keyword the post targets. */
  primaryKeyword: string;
  /** Secondary keywords: meta keywords + article:tag. */
  keywords: string[];
  /** Brand names covered (schema "about"/"mentions" + tags). */
  brands: string[];
  /** Shop categories the post supports (internal links + CTA). */
  categories: { name: string; slug: string }[];
  image: string;
  imageAlt: string;
  body: BlogBlock[];
  faqs: BlogFaq[];
  sources: BlogSource[];
};
