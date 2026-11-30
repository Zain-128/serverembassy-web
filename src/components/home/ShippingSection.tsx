"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Globe2, PackageCheck, Truck } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { prefersLiteVisuals, useNearViewport } from "@/lib/useNearViewport";
import { useClientValue } from "@/lib/clientValue";

const ShippingGlobe = dynamic(() => import("@/components/3d/ShippingGlobe"), { ssr: false });

// Facts mirror the shipping answers in /faq.
const POINTS = [
  { icon: Truck, title: "Free US ground shipping", body: "On qualifying US orders over $199. Expedited and freight options are available too." },
  { icon: Globe2, title: "International shipping", body: "We ship worldwide. Duties and taxes are paid by the customer unless quoted otherwise." },
  { icon: PackageCheck, title: "Bulk & wholesale freight", body: "Volume orders are priced by quotation, with freight arranged to your dock." },
];

export default function ShippingSection({ theme = "light" }: { theme?: "dark" | "light" }) {
  const isLight = theme === "light";
  const [ref, near] = useNearViewport<HTMLDivElement>();
  const webgl = useClientValue(() => !prefersLiteVisuals(), false);

  return (
    <section className={isLight ? "bg-white text-[#0b1220]" : "bg-[#05070c] text-white"}>
      <div className="container-se grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
        <ScrollReveal>
          <h2 className={`font-display text-xl font-bold uppercase tracking-[0.04em] sm:text-2xl ${isLight ? "text-[#0066ff]" : "text-white"}`}>
            Shipped across the US & worldwide
          </h2>
          <p className={`mt-3 max-w-lg text-sm leading-relaxed sm:text-base ${isLight ? "text-slate-500" : "text-white/60"}`}>
            Tested enterprise hardware packed for transit and sent to data centers, MSPs and IT teams across the US and abroad.
          </p>
          <ul className="mt-8 grid gap-5">
            {POINTS.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#0066ff] text-white shadow-[0_8px_24px_rgba(0,102,255,0.3)]">
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block text-sm font-bold uppercase tracking-[0.05em]">{title}</span>
                  <span className={`mt-1 block text-sm leading-relaxed ${isLight ? "text-slate-500" : "text-white/55"}`}>{body}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link
            href="/policies/shipping"
            className="mt-8 inline-flex items-center rounded-full bg-[#0066ff] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0052cc]"
          >
            Read the shipping policy
          </Link>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div
            ref={ref}
            className="relative aspect-square w-full overflow-hidden rounded-3xl bg-[#030816] shadow-[0_30px_80px_rgba(3,8,22,0.35)]"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(0,102,255,0.35),transparent_65%)]" />
            {webgl && near ? (
              <ShippingGlobe />
            ) : (
              <div className="absolute inset-0 grid place-items-center">
                <Globe2 size={120} className="text-[#0066ff]/50" />
              </div>
            )}
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#ffcc00]" /> Based in Orlando, FL
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
