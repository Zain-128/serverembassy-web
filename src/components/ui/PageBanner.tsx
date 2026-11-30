import Link from "next/link";
import type { ReactNode } from "react";

/** Dark navy page intro band, matching the homepage hero. */
export default function PageBanner({
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-[#030816] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_80%_0%,rgba(0,102,255,0.4),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="container-se relative py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="text-xs text-white/55">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {i > 0 ? <span className="mx-2">/</span> : null}
              {c.href ? (
                <Link href={c.href} className="hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span className="text-white/85">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <span className="mt-5 inline-flex rounded-full bg-[#0066ff] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider shadow-[0_4px_24px_rgba(0,102,255,0.45)]">
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-3xl font-display text-3xl font-black uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">{description}</p>
        {children}
      </div>
    </section>
  );
}
