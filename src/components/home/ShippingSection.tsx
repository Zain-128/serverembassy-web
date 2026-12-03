"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Globe2, PackageCheck, Truck } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { projectPoint, WORLD_DOTS, WORLD_MAP } from "@/lib/worldMap";

// Facts mirror the shipping answers in /faq.
const POINTS = [
  { icon: Truck, title: "Free US ground shipping", body: "On qualifying US orders over $199. Expedited and freight options are available too." },
  { icon: Globe2, title: "International shipping", body: "We ship worldwide. Duties and taxes are paid by the customer unless quoted otherwise." },
  { icon: PackageCheck, title: "Bulk and wholesale freight", body: "Volume orders are priced by quotation, with freight arranged to your dock." },
];

const ORLANDO = projectPoint(28.54, -81.38);

/** Illustrative routes; not a list of offices or warehouses. */
const ROUTES = [
  [47.6, -122.3], // Seattle
  [34.1, -118.2], // Los Angeles
  [40.7, -74.0], // New York
  [-23.5, -46.6], // São Paulo
  [51.5, -0.1], // London
  [-26.2, 28.0], // Johannesburg
  [25.2, 55.3], // Dubai
  [1.35, 103.8], // Singapore
  [35.7, 139.7], // Tokyo
  [-33.9, 151.2], // Sydney
].map(([lat, lon]) => {
  const to = projectPoint(lat, lon);
  const dist = Math.hypot(to.x - ORLANDO.x, to.y - ORLANDO.y);
  const midY = Math.max(8, Math.min(ORLANDO.y, to.y) - dist * 0.22);
  return { to, d: `M${ORLANDO.x} ${ORLANDO.y}Q${(ORLANDO.x + to.x) / 2} ${midY} ${to.x} ${to.y}` };
});

function RouteMap({ isLight }: { isLight: boolean }) {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox={`0 0 ${WORLD_MAP.width} ${WORLD_MAP.height}`}
      role="img"
      aria-label="World map with shipping routes from Orlando, Florida"
      className="h-auto w-full overflow-visible"
    >
      <path d={WORLD_DOTS} fill="none" strokeLinecap="round" strokeWidth={4.2} stroke={isLight ? "#bfd0ea" : "#27436f"} />
      {ROUTES.map(({ to, d }, i) => (
        <g key={d}>
          <motion.path
            d={d}
            fill="none"
            stroke="#0066ff"
            strokeWidth={1.8}
            strokeLinecap="round"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.3, delay: 0.2 + i * 0.12, ease: "easeInOut" }}
          />
          <motion.circle
            cx={to.x}
            cy={to.y}
            r={4.5}
            fill="#0066ff"
            stroke={isLight ? "#ffffff" : "#05070c"}
            strokeWidth={2}
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.3, delay: 1.3 + i * 0.12 }}
          />
        </g>
      ))}
      <circle cx={ORLANDO.x} cy={ORLANDO.y} r={15} fill="#ffcc00" opacity={0.28} />
      <circle cx={ORLANDO.x} cy={ORLANDO.y} r={7} fill="#ffcc00" stroke={isLight ? "#0b1220" : "#05070c"} strokeWidth={2} />
      <text
        x={ORLANDO.x - 20}
        y={ORLANDO.y + 40}
        textAnchor="middle"
        className="font-display text-[34px] font-bold sm:text-[17px]"
        fill={isLight ? "#0b1220" : "#ffffff"}
        stroke={isLight ? "#ffffff" : "#05070c"}
        strokeWidth={5}
        paintOrder="stroke"
      >
        Orlando, FL
      </text>
    </svg>
  );
}

export default function ShippingSection({ theme = "light" }: { theme?: "dark" | "light" }) {
  const isLight = theme === "light";
  const soft = isLight ? "text-slate-600" : "text-white/65";

  return (
    <section className={isLight ? "bg-white text-[#0b1220]" : "bg-[#05070c] text-white"}>
      <div className="container-se py-14 md:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl">
              Shipped across the US and worldwide
            </h2>
            <p className={`mt-4 text-sm leading-relaxed sm:text-base ${soft}`}>
              Tested enterprise hardware, packed for transit and sent to data centers, MSPs and IT teams.
            </p>
            <Link
              href="/policies/shipping"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0066ff] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0052cc]"
            >
              Shipping policy <ArrowRight size={15} />
            </Link>
          </ScrollReveal>
          <RouteMap isLight={isLight} />
        </div>

        <ul className={`mt-10 grid gap-6 border-t pt-8 md:grid-cols-3 md:gap-8 ${isLight ? "border-[#e3eaf5]" : "border-white/10"}`}>
          {POINTS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-3.5">
              <Icon size={22} className="mt-0.5 shrink-0 text-[#0066ff]" />
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className={`mt-1 text-sm leading-relaxed ${soft}`}>{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
