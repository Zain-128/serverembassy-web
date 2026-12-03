import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, Phone } from "lucide-react";
import ArticleBody from "@/components/blog/ArticleBody";
import RichText from "@/components/blog/RichText";
import {
  BLOG_AUTHOR,
  formatPostDate,
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
  plainText,
  postWordCount,
  readMinutes,
  tocFor,
} from "@/lib/blog";
import { STORE_CONTACT } from "@/lib/constants/contact";
import { absoluteUrl, blogPostingJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

// All posts are known at build time; unknown slugs 404 instead of rendering.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = absoluteUrl(`/blog/${post.slug}`);
  const tags = [...new Set([post.primaryKeyword, ...post.brands, ...post.categories.map((c) => c.name)])];
  return {
    title: post.metaTitle,
    description: post.description,
    keywords: [post.primaryKeyword, ...post.keywords, ...post.brands],
    authors: [{ name: BLOG_AUTHOR }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified ?? post.datePublished,
      section: post.topic,
      tags,
      images: [{ url: absoluteUrl(post.image), alt: post.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [absoluteUrl(post.image)],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const toc = tocFor(post);
  const related = getRelatedPosts(post);
  const minutes = readMinutes(post);

  const jsonLd = [
    blogPostingJsonLd({
      slug: post.slug,
      title: post.title,
      description: post.description,
      image: post.image,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      keywords: [post.primaryKeyword, ...post.keywords],
      brands: post.brands,
      topic: post.topic,
      wordCount: postWordCount(post),
      author: BLOG_AUTHOR,
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
    ...(post.faqs.length
      ? [faqJsonLd(post.faqs.map((f) => ({ question: f.question, answer: plainText(f.answer) })))]
      : []),
  ];

  return (
    <article>
      {jsonLd.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}

      <header className="relative isolate overflow-hidden bg-[#030816] text-white">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_110%_at_88%_0%,rgba(0,102,255,0.5),transparent_65%)]" />
        <div className="container-se pb-32 pt-10 md:pb-44 md:pt-14">
          <div className="mx-auto max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-xs text-white/60">
              <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden className="mx-1.5 text-white/30">/</span>{" "}
              <Link href="/blog" className="hover:text-white">Blog</Link> <span aria-hidden className="mx-1.5 text-white/30">/</span>{" "}
              <span className="text-white/90">{post.topic}</span>
            </nav>
            <h1 className="mt-5 max-w-4xl font-display text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl">{post.title}</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">{post.excerpt}</p>
            <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/60">
              <span>By {BLOG_AUTHOR}</span>
              <time dateTime={post.datePublished}>{formatPostDate(post.datePublished)}</time>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {minutes} min read</span>
            </p>
          </div>
        </div>
      </header>

      <div className="container-se pb-14">
      <div className="relative z-10 mx-auto -mt-24 aspect-[16/8] max-w-5xl overflow-hidden rounded-3xl bg-white shadow-lift md:-mt-32">
        <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-10 lg:grid-cols-[1fr_260px]">
        <div className="min-w-0">
          <ArticleBody blocks={post.body} />

          {post.faqs.length ? (
            <section className="mt-12" aria-labelledby="faq">
              <h2 id="faq" className="font-display text-2xl font-bold tracking-tight text-navy">
                Frequently asked questions
              </h2>
              <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-white">
                {post.faqs.map((f) => (
                  <details key={f.question} className="group p-5">
                    <summary className="cursor-pointer list-none font-semibold text-navy marker:hidden">
                      {f.question}
                    </summary>
                    <p className="mt-3 text-ink/85">
                      <RichText text={f.answer} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          <section className="mt-12 rounded-3xl bg-navy p-6 text-white md:p-8">
            <h2 className="font-display text-xl font-bold">Need a quote or a hard-to-find part?</h2>
            <p className="mt-2 text-white/75">
              Send us the part numbers or the server/switch model and we&apos;ll confirm compatibility, condition and
              lead time, usually the same business day.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/contact?subject=Fast+Quote+Request"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                Request a quote <ArrowRight size={16} />
              </Link>
              <a
                href={`tel:${STORE_CONTACT.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Phone size={16} /> {STORE_CONTACT.phone}
              </a>
            </div>
          </section>

          {post.sources.length ? (
            <section className="mt-10" aria-labelledby="sources">
              <h2 id="sources" className="text-sm font-bold uppercase tracking-wider text-muted">Sources</h2>
              <ul className="mt-3 space-y-1.5 text-sm">
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="text-brand hover:underline">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-48 lg:self-start">
          {toc.length ? (
            <nav aria-label="On this page" className="rounded-2xl border border-line bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-muted">On this page</p>
              <ol className="mt-3 space-y-2 text-sm">
                {toc.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-navy hover:text-brand">{t.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">Shop this topic</p>
            <ul className="mt-3 space-y-2 text-sm">
              {post.categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/shop/${c.slug}`} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
                    {c.name} <ArrowRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
            {post.brands.length ? (
              <>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-muted">Brands covered</p>
                <p className="mt-2 flex flex-wrap gap-1.5">
                  {post.brands.map((b) => (
                    <Link
                      key={b}
                      href={`/shop?q=${encodeURIComponent(b)}`}
                      className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand hover:bg-brand hover:text-white"
                    >
                      {b}
                    </Link>
                  ))}
                </p>
              </>
            ) : null}
          </div>
        </aside>
      </div>

      {related.length ? (
        <section className="mx-auto mt-16 max-w-5xl" aria-labelledby="related">
          <h2 id="related" className="font-display text-2xl font-bold tracking-tight text-navy">Related guides</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-2xl border border-line bg-white p-5 hover:border-brand/40">
                <p className="text-xs font-bold uppercase tracking-wider text-brand">{p.topic}</p>
                <p className="mt-2 font-display font-bold leading-snug text-navy group-hover:text-brand">{p.title}</p>
                <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      </div>
    </article>
  );
}
