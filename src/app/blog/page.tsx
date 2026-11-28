import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { formatPostDate, getAllPosts, readMinutes } from "@/lib/blog";
import { absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "Enterprise IT hardware guides: server memory, hard drives, SSDs, Cisco switches, firewalls, transceivers and power supplies. Buying advice for Dell, HPE, Cisco & Juniper.";

export const metadata: Metadata = {
  title: "Enterprise IT Hardware Blog & Buying Guides",
  description: DESCRIPTION,
  keywords: [
    "enterprise IT hardware blog",
    "server buying guide",
    "refurbished server guide",
    "Cisco switch guide",
    "server memory guide",
    "data center hardware news",
  ],
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: absoluteUrl("/blog"),
    title: "Enterprise IT Hardware Blog & Buying Guides | Power Line Devices",
    description: DESCRIPTION,
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const [lead, ...rest] = posts;

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: posts.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(`/blog/${p.slug}`),
      name: p.title,
    })),
  };

  return (
    <div className="container-se py-10 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ])),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />

      <nav aria-label="Breadcrumb" className="text-xs text-muted">
        <Link href="/" className="hover:text-brand">Home</Link> <span aria-hidden>/</span>{" "}
        <span className="text-navy">Blog</span>
      </nav>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy md:text-4xl">
        Enterprise IT Hardware Blog
      </h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">
        Buying guides and market updates for the hardware we stock: server memory, enterprise drives, Cisco and
        Juniper networking, firewalls, optics and power. Written for IT buyers, MSPs and data center teams.
      </p>

      {lead ? (
        <article className="mt-10 grid overflow-hidden rounded-3xl border border-line bg-white shadow-card md:grid-cols-2">
          <Link href={`/blog/${lead.slug}`} className="relative block aspect-[16/10] md:aspect-auto md:min-h-80">
            <Image src={lead.image} alt={lead.imageAlt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </Link>
          <div className="flex flex-col justify-center p-6 md:p-10">
            <p className="text-xs font-bold uppercase tracking-wider text-brand">{lead.topic}</p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-navy md:text-3xl">
              <Link href={`/blog/${lead.slug}`} className="hover:text-brand">{lead.title}</Link>
            </h2>
            <p className="mt-3 text-muted">{lead.excerpt}</p>
            <p className="mt-4 flex items-center gap-3 text-xs text-muted">
              <time dateTime={lead.datePublished}>{formatPostDate(lead.datePublished)}</time>
              <span className="inline-flex items-center gap-1"><Clock size={12} /> {readMinutes(lead)} min read</span>
            </p>
            <Link href={`/blog/${lead.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
              Read the guide <ArrowRight size={16} />
            </Link>
          </div>
        </article>
      ) : null}

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <article key={post.slug} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
            <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-brand">{post.topic}</p>
              <h2 className="mt-2 font-display text-lg font-bold leading-snug text-navy">
                <Link href={`/blog/${post.slug}`} className="hover:text-brand">{post.title}</Link>
              </h2>
              <p className="mt-2 flex-1 text-sm text-muted">{post.excerpt}</p>
              <p className="mt-4 flex items-center gap-3 text-xs text-muted">
                <time dateTime={post.datePublished}>{formatPostDate(post.datePublished)}</time>
                <span className="inline-flex items-center gap-1"><Clock size={12} /> {readMinutes(post)} min read</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
