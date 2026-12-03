"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, Cpu, HardDrive, MemoryStick, MousePointer2, Network, Plug, Server, SquareStack } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { activePartAt, TEARDOWN_PARTS, TEARDOWN_WINDOW, type TeardownPart } from "@/lib/teardown";
import { prefersLiteVisuals } from "@/lib/liteVisuals";
import { useClientValue } from "@/lib/clientValue";
import { EASE } from "@/lib/motion";

const ServerTeardown = dynamic(() => import("@/components/3d/ServerTeardown"), { ssr: false });

type PartInfo = { label: string; short: string; blurb: string; href: string; icon: LucideIcon };

const PARTS: Record<TeardownPart, PartInfo> = {
  lid: { label: "Server Systems", short: "Chassis", blurb: "Dell PowerEdge, HPE ProLiant & Supermicro rack servers.", href: "/shop/server-systems", icon: Server },
  cpu: { label: "Processors", short: "CPU", blurb: "Intel Xeon and AMD EPYC server CPUs.", href: "/shop/processors", icon: Cpu },
  memory: { label: "Server Memory", short: "Memory", blurb: "DDR4 & DDR5 ECC registered server RAM.", href: "/shop/server-memory", icon: MemoryStick },
  drives: { label: "Server Hard Drives", short: "Drives", blurb: "SAS, SATA & NVMe drives for servers and arrays.", href: "/shop/server-hard-drive", icon: HardDrive },
  raid: { label: "RAID Controllers", short: "RAID", blurb: "Hardware RAID controllers and HBAs.", href: "/shop/raid-controllers", icon: SquareStack },
  nic: { label: "Network Cards", short: "Network", blurb: "1GbE to 100GbE server network adapters.", href: "/shop/network-interface-cards", icon: Network },
  psu: { label: "Power Supplies", short: "Power", blurb: "Hot-swap server power supplies.", href: "/shop/power-supplies", icon: Plug },
};

function Heading({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#ffcc00] short:lg:hidden">Inside the rack</p>
      <h2
        className={`mt-3 font-display font-black uppercase leading-[1.02] tracking-tight text-balance text-white ${
          compact ? "text-3xl sm:text-4xl" : "text-[clamp(1.9rem,3.2vw,3rem)] short:mt-0 short:text-[1.65rem]"
        }`}
      >
        Every part your <span className="text-[#3d8bff]">server</span> runs on
      </h2>
    </div>
  );
}

/** The big card describing the part currently coming out of the server. */
function ActivePart({ part }: { part: TeardownPart | null }) {
  return (
    <div className="relative mt-7 min-h-[230px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur short:mt-4 short:min-h-[172px] short:p-4">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#0066ff]/25 blur-3xl" />
      <AnimatePresence mode="wait">
        {part ? (
          <motion.div
            key={part}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="relative"
          >
            {(() => {
              const info = PARTS[part];
              const Icon = info.icon;
              const n = TEARDOWN_PARTS.indexOf(part) + 1;
              return (
                <>
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl short:h-9 short:w-9 bg-[#0066ff] text-white shadow-[0_10px_30px_rgba(0,102,255,0.45)]">
                      <Icon size={22} />
                    </span>
                    <span className="font-mono text-xs text-white/45">
                      {String(n).padStart(2, "0")} / {String(TEARDOWN_PARTS.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-white short:mt-2.5 short:text-xl">{info.label}</h3>
                  <p className="mt-1.5 text-sm text-white/75 short:mt-0.5">{info.blurb}</p>
                  <Link
                    href={info.href}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 short:mt-2.5 short:py-1.5 text-xs font-bold uppercase tracking-wider text-[#0b1220] transition hover:bg-[#ffcc00]"
                  >
                    Shop {info.label} <ArrowRight size={14} />
                  </Link>
                </>
              );
            })()}
          </motion.div>
        ) : (
          <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative">
            <span className="grid h-12 w-12 place-items-center rounded-xl short:h-9 short:w-9 bg-white/10 text-white">
              <MousePointer2 size={22} />
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-white short:mt-2.5 short:text-xl">Scroll to open it up</h3>
            <p className="mt-1.5 text-sm text-white/60">
              Keep scrolling and a 2U server comes apart, part by part. Each part links to what we stock for it, tested before it ships.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Desktop: a tall scroll track with a sticky 3D server that comes apart as you scroll. */
function ScrollTeardown() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const [active, setActive] = useState<TeardownPart | null>(null);
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(activePartAt(p)));

  // Jump the page to the scroll position where a part is fully out.
  function goTo(part: TeardownPart) {
    const el = track.current;
    if (!el) return;
    const [, end] = TEARDOWN_WINDOW[part];
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * (end - 0.01), behavior: "smooth" });
  }

  return (
    <section className="relative bg-[#030816]">
      <div ref={track} className="relative h-[320vh]">
        <div className="sticky top-[var(--header-h,0px)] flex h-[calc(100svh-var(--header-h,0px))] items-center overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_68%_55%,rgba(0,102,255,0.3),transparent_70%)]" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />

          <div className="container-se relative grid h-full w-full grid-cols-[minmax(0,4fr)_minmax(0,6fr)] items-center gap-8 py-6 short:py-3">
            <div className="max-w-md">
              <Heading />
              <ActivePart part={active} />

              {/* Step rail */}
              <ol className="mt-6 flex gap-1.5 short:mt-3.5" aria-label="Server parts">
                {TEARDOWN_PARTS.map((part) => {
                  const on = part === active;
                  const passed = active ? TEARDOWN_PARTS.indexOf(part) < TEARDOWN_PARTS.indexOf(active) : false;
                  return (
                    <li key={part} className="flex-1">
                      <button type="button" onClick={() => goTo(part)} className="group w-full text-left" aria-current={on ? "step" : undefined}>
                        <span
                          className={`block h-1 rounded-full transition-colors duration-300 ${
                            on ? "bg-[#0066ff]" : passed ? "bg-[#0066ff]/50" : "bg-white/15 group-hover:bg-white/30"
                          }`}
                        />
                        <span className={`mt-2 block truncate text-[10px] short:mt-1.5 font-semibold uppercase tracking-wider transition-colors ${on ? "text-white" : "text-white/40 group-hover:text-white/70"}`}>
                          {PARTS[part].short}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <motion.div
              className="relative h-full max-h-[720px] min-h-0"
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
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

  // Phones, tablets and reduced-motion: a compact grid of the same links.
  return (
    <section className="bg-[#030816] py-14 md:py-20">
      <div className="container-se">
        <Heading compact />
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {TEARDOWN_PARTS.map((part) => {
            const { label, href, icon: Icon } = PARTS[part];
            return (
              <Link
                key={part}
                href={href}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-[#0066ff] hover:bg-[#0066ff]/10"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0066ff] text-white">
                  <Icon size={18} />
                </span>
                <span className="mt-3 flex items-center justify-between gap-2 text-sm font-bold uppercase tracking-wide text-white">
                  {label}
                  <ArrowRight size={14} className="shrink-0 text-white/40 transition group-hover:translate-x-0.5 group-hover:text-white" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
