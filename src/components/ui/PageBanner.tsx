import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Navy intro band used at the top of every inner page, matching the homepage
 * hero. `compact` is for task pages (cart, checkout, account) where the
 * content below matters more than the heading.
 */
export default function PageBanner({
  eyebrow,
  title,
  description,
  crumbs,
  compact = false,
  aside,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  crumbs: { label: string; href?: string }[];
  compact?: boolean;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#030816] text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_110%_at_88%_0%,rgba(0,102,255,0.5),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:44px_44px] [mask-image:linear-gradient(90deg,transparent,#000)]" />
      <div className={`container-se flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${compact ? "py-7 md:py-9" : "py-10 md:py-14"}`}>
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="text-xs text-white/60">
            {crumbs.map((c, i) => (
              <span key={c.label}>
                {i > 0 ? <span className="mx-2 text-white/30">/</span> : null}
                {c.href ? (
                  <Link href={c.href} className="transition hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white/90">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          {eyebrow ? (
            <p className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#ffcc00]">
              <span className="h-px w-6 bg-[#ffcc00]" /> {eyebrow}
            </p>
          ) : null}
          <h1
            className={`max-w-3xl font-display font-black uppercase leading-[1.05] tracking-tight ${eyebrow ? "mt-3" : "mt-4"} ${
              compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl lg:text-5xl"
            }`}
          >
            {title}
          </h1>
          {description ? <div className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">{description}</div> : null}
          {children}
        </div>
        {aside ? <div className="shrink-0">{aside}</div> : null}
      </div>
    </section>
  );
}
