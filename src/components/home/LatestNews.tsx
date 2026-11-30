"use client";

import Link from "next/link";

import Image from "next/image";

// Latest three guides from /blog (kept as a small static list so this client
// component doesn't pull every post body into the homepage bundle).
const posts = [
  {
    date: "Nov 29, 2026",
    title: "SERVER MEMORY PRICES IN 2026: A DDR4 AND DDR5 RDIMM BUYING GUIDE",
    excerpt:
      "AI data centers are soaking up DRAM supply. How to choose, match and source DDR4 and DDR5 RDIMMs for Dell PowerEdge and HPE ProLiant servers.",
    href: "/blog/server-memory-prices-2026-ddr4-ddr5-guide",
    image: "/images/home/news-circuit.png",
  },
  {
    date: "Nov 29, 2026",
    title: "THE 2026 ENTERPRISE HARD DRIVE SHORTAGE: HOW TO SOURCE SAS AND SATA DRIVES",
    excerpt:
      "Seagate and Western Digital say 2026 output is largely committed. How to keep servers and arrays stocked with the right enterprise drives.",
    href: "/blog/enterprise-hard-drive-shortage-2026",
    image: "/images/home/news-table.png",
  },
  {
    date: "Nov 29, 2026",
    title: "CISCO ASA 5500-X END OF LIFE: FIREPOWER, FORTIGATE OR SPARES?",
    excerpt:
      "What ASA end of life means for your firewalls, and how to plan the move to Firepower, Secure Firewall or FortiGate.",
    href: "/blog/cisco-asa-end-of-life-firewall-migration",
    image: "/images/home/news-motherboard.png",
  },
];

export default function LatestNews({ theme = "dark" }: { theme?: "dark" | "light" }) {
  const isLight = theme === "light";
  return (
    <section className={isLight ? "bg-white text-[#0b1220]" : "bg-[#05070c] text-white"}>
      <div className="container-se py-12 md:py-14">
        <div className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <h2
            className={`font-display text-xl font-bold uppercase tracking-[0.04em] sm:text-2xl ${
              isLight ? "text-[#0066ff]" : "text-white"
            }`}
          >
            OUR LATEST NEWS
          </h2>
          <p className={`text-sm ${isLight ? "text-slate-500" : "text-white/50"}`}>
            Don&apos;t miss out on this week&apos;s enterprise hardware deals
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {posts.map((post, index) => (
            <article key={`${post.title}-${index}`} className="group">
              <Link
                href={post.href}
                className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-black/40 transition hover:ring-2 hover:ring-brand/50 shadow-md"
                aria-label={post.title}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
              <p className={`mt-4 text-xs ${isLight ? "text-slate-400" : "text-white/45"}`}>{post.date}</p>
              <h3
                className={`mt-2 font-display text-sm font-bold uppercase leading-snug tracking-wide ${
                  isLight ? "text-[#0b1220]" : "text-white"
                }`}
              >
                <Link href={post.href} className="transition hover:text-brand">
                  {post.title}
                </Link>
              </h3>
              <p className={`mt-2 text-sm leading-relaxed ${isLight ? "text-slate-500" : "text-white/50"}`}>
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
