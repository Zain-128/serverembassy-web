"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Cpu, HardDrive, MemoryStick, Network, Plug, Server, SquareStack } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { activePartAt, type TeardownPart } from "@/lib/teardown";
import { prefersLiteVisuals } from "@/lib/useNearViewport";
import { useClientValue } from "@/lib/clientValue";

const ServerTeardown = dynamic(() => import("@/components/3d/ServerTeardown"), { ssr: false });

const PARTS: { id: TeardownPart; label: string; blurb: string; href: string; icon: LucideIcon }[] = [
  { id: "lid", label: "Server Systems", blurb: "Dell PowerEdge, HPE ProLiant & Supermicro rack servers.", href: "/shop/server-systems", icon: Server },
  { id: "cpu", label: "Processors", blurb: "Intel Xeon and AMD EPYC server CPUs.", href: "/shop/processors", icon: Cpu },
  { id: "memory", label: "Server Memory", blurb: "DDR4 & DDR5 ECC registered server RAM.", href: "/shop/server-memory", icon: MemoryStick },
  { id: "drives", label: "Server Hard Drives", blurb: "SAS, SATA & NVMe drives for servers and arrays.", href: "/shop/server-hard-drive", icon: HardDrive },
  { id: "raid", label: "RAID Controllers", blurb: "Hardware RAID controllers and HBAs.", href: "/shop/raid-controllers", icon: SquareStack },
  { id: "nic", label: "Network Cards", blurb: "1GbE to 100GbE server network adapters.", href: "/shop/network-interface-cards", icon: Network },
  { id: "psu", label: "Power Supplies", blurb: "Hot-swap server power supplies.", href: "/shop/power-supplies", icon: Plug },
];

function Heading() {
  return (
    <div className="max-w-xl">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffcc00]">Inside the rack</p>
      <h2 className="mt-3 font-display text-3xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
        Every part your <span className="text-[#3d8bff]">server</span> runs on
      </h2>
      <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
        Take a 2U server apart. Each component links to the parts we stock for it, tested before it ships.
      </p>
    </div>
  );
}

function PartsList({ active, className = "" }: { active: TeardownPart | null; className?: string }) {
  return (
    <ul className={`mt-8 grid gap-2.5 ${className}`}>
      {PARTS.map(({ id, label, blurb, href, icon: Icon }) => {
        const on = active === id;
        return (
          <li key={id}>
            <Link
              href={href}
              className={`group flex items-start gap-3.5 rounded-xl border px-4 py-3 transition-all duration-300 ${
                on
                  ? "border-[#0066ff] bg-[#0066ff]/15 shadow-[0_0_30px_rgba(0,102,255,0.25)]"
                  : "border-white/10 bg-white/[0.03] hover:border-white/25"
              }`}
            >
              <span className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors ${on ? "bg-[#0066ff] text-white" : "bg-white/10 text-white/70"}`}>
                <Icon size={17} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-[0.06em] text-white">
                  {label}
                  <ArrowUpRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-white/55">{blurb}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Desktop: a tall scroll track with a sticky 3D server that comes apart as you scroll. */
function ScrollTeardown() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const [active, setActive] = useState<TeardownPart | null>(null);
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(activePartAt(p)));

  return (
    <section className="relative bg-[#030816]">
      <div ref={track} className="relative h-[300vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_70%_50%,rgba(0,102,255,0.28),transparent_70%)]" />
          <div className="container-se relative grid w-full grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-10">
            <div>
              <Heading />
              <PartsList active={active} />
            </div>
            <motion.div
              className="relative h-[78vh]"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <ServerTeardown progress={scrollYProgress} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function InsideTheServer() {
  const webgl = useClientValue(() => window.innerWidth >= 1024 && !prefersLiteVisuals(), false);
  if (webgl) return <ScrollTeardown />;

  // Phones, tablets and reduced-motion: the same links without the 3D scene.
  return (
    <section className="bg-[#030816] py-14 md:py-20">
      <div className="container-se">
        <Heading />
        <PartsList active={null} className="sm:grid-cols-2" />
      </div>
    </section>
  );
}
