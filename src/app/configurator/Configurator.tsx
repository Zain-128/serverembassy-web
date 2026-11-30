"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, CheckCircle2, Cpu, HardDrive, Loader2, MemoryStick, Minus, Network, Plug, Plus, Server, SquareStack } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { TextField, TextareaField } from "@/components/ui/fields";
import { useCreateQuoteMutation } from "@/store/storeApi";
import { useToast } from "@/components/Toast";
import { EASE } from "@/lib/motion";

type Step = { id: string; title: string; icon: LucideIcon; options: string[] };

const STEPS: Step[] = [
  {
    id: "platform",
    title: "Platform",
    icon: Server,
    options: ["Dell PowerEdge R640 (1U)", "Dell PowerEdge R740 (2U)", "Dell PowerEdge R750 (2U)", "HPE ProLiant DL360 Gen10 (1U)", "HPE ProLiant DL380 Gen10 (2U)", "Supermicro 1U / 2U", "Not sure, recommend one"],
  },
  {
    id: "cpu",
    title: "Processors",
    icon: Cpu,
    options: ["1× Intel Xeon Silver", "2× Intel Xeon Silver", "2× Intel Xeon Gold", "2× Intel Xeon Platinum", "1× AMD EPYC", "2× AMD EPYC"],
  },
  { id: "memory", title: "Memory", icon: MemoryStick, options: ["64 GB", "128 GB", "256 GB", "512 GB", "768 GB", "1 TB +"] },
  {
    id: "storage",
    title: "Storage",
    icon: HardDrive,
    options: ["2× SAS HDD", "4× SAS HDD", "8× SAS HDD", "2× SATA SSD", "4× SATA SSD", "4× NVMe SSD", "No drives (I have my own)"],
  },
  { id: "raid", title: "RAID / HBA", icon: SquareStack, options: ["Hardware RAID (PERC / Smart Array)", "HBA / pass-through", "No controller"] },
  { id: "network", title: "Networking", icon: Network, options: ["Onboard 1GbE only", "Add 10GbE SFP+", "Add 10GbE Base-T", "Add 25GbE SFP28", "Add 100GbE QSFP28"] },
  { id: "power", title: "Power", icon: Plug, options: ["Single PSU", "Redundant hot-swap PSUs"] },
];

export default function Configurator() {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [qty, setQty] = useState(1);
  const [sent, setSent] = useState(false);
  const [createQuote, { isLoading }] = useCreateQuoteMutation();
  const { toast } = useToast();

  const done = STEPS.filter((s) => picks[s.id]).length;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (done < STEPS.length) {
      toast("Pick an option in every step first.", "warning");
      return;
    }
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const spec = STEPS.map((s) => `${s.title}: ${picks[s.id]}`).join("\n");
    try {
      await createQuote({
        name: get("name"),
        email: get("email"),
        phone: get("phone") || undefined,
        company: get("company") || undefined,
        partNumber: `Configured server: ${picks.platform}`.slice(0, 120),
        quantity: qty,
        message: ["SERVER CONFIGURATOR REQUEST", `Quantity: ${qty}`, "", spec, "", get("notes")].join("\n"),
      }).unwrap();
      setSent(true);
    } catch {
      toast("We couldn't send your build. Please try again or call us.", "error");
    }
  }

  if (sent) {
    return (
      <div className="container-se py-16">
        <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-10 text-center shadow-card">
          <CheckCircle2 size={52} className="mx-auto text-[#0066ff]" />
          <h2 className="mt-4 font-display text-2xl font-bold text-navy">Build sent for quoting</h2>
          <p className="mt-2 text-sm text-muted">We&apos;ll check compatibility and availability, then email you a quote for {qty} server{qty > 1 ? "s" : ""}.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="container-se grid gap-8 py-10 lg:grid-cols-12 lg:py-14">
      <div className="space-y-6 lg:col-span-8">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <motion.fieldset
              key={step.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
            >
              <legend className="sr-only">{step.title}</legend>
              <div className="flex items-center gap-3">
                <span className={`grid h-10 w-10 place-items-center rounded-xl transition ${picks[step.id] ? "bg-[#0066ff] text-white" : "bg-blue-50 text-[#0066ff]"}`}>
                  {picks[step.id] ? <Check size={18} /> : <Icon size={18} />}
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Step {i + 1}</p>
                  <h2 className="font-display text-base font-bold uppercase tracking-[0.04em] text-[#0b1220]">{step.title}</h2>
                </div>
              </div>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {step.options.map((opt) => {
                  const on = picks[step.id] === opt;
                  return (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => setPicks((p) => ({ ...p, [step.id]: opt }))}
                      aria-pressed={on}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                        on ? "border-[#0066ff] bg-[#0066ff]/[0.06] text-[#0066ff] ring-2 ring-[#0066ff]/20" : "border-gray-200 hover:border-[#0066ff]/50"
                      }`}
                    >
                      {opt}
                      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${on ? "border-[#0066ff] bg-[#0066ff] text-white" : "border-gray-300"}`}>
                        {on ? <Check size={12} /> : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.fieldset>
          );
        })}
      </div>

      <aside className="lg:col-span-4">
        <div className="sticky top-24 overflow-hidden rounded-3xl bg-[#030816] text-white shadow-[0_30px_80px_rgba(3,8,22,0.35)]">
          <div className="relative p-6">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,102,255,0.4),transparent_60%)]" />
            <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-[#ffcc00]">Your build</p>
            <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full bg-[#0066ff]" animate={{ width: `${(done / STEPS.length) * 100}%` }} transition={{ duration: 0.4, ease: EASE }} />
            </div>
            <p className="relative mt-2 text-xs text-white/55">
              {done} of {STEPS.length} steps chosen
            </p>
            <ul className="relative mt-5 space-y-2.5 text-sm">
              {STEPS.map((s) => (
                <li key={s.id} className="flex justify-between gap-3 border-b border-white/10 pb-2.5">
                  <span className="text-white/50">{s.title}</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={picks[s.id] ?? "none"}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      className={`text-right font-medium ${picks[s.id] ? "text-white" : "text-white/30"}`}
                    >
                      {picks[s.id] ?? "—"}
                    </motion.span>
                  </AnimatePresence>
                </li>
              ))}
            </ul>
            <div className="relative mt-5 flex items-center justify-between">
              <span className="text-sm text-white/60">Quantity</span>
              <div className="flex items-center gap-2 rounded-full bg-white/10 p-1">
                <button type="button" aria-label="Fewer" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/15">
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center text-sm font-bold">{qty}</span>
                <button type="button" aria-label="More" onClick={() => setQty((q) => Math.min(500, q + 1))} className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/15">
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>
          <div className="space-y-4 bg-white p-6 text-[#0b1220]">
            <TextField label="Full name" name="name" required autoComplete="name" />
            <TextField label="Work email" name="email" type="email" required autoComplete="email" />
            <div className="grid grid-cols-2 gap-3">
              <TextField label="Company" name="company" autoComplete="organization" />
              <TextField label="Phone" name="phone" type="tel" autoComplete="tel" />
            </div>
            <TextareaField label="Notes" name="notes" rows={2} placeholder="OS, rails, bezel, target budget…" />
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0066ff] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,102,255,0.3)] transition hover:bg-[#0052cc] disabled:opacity-60"
            >
              {isLoading ? <Loader2 size={16} className="animate-spin" /> : null}
              Get a quote for this build
            </button>
          </div>
        </div>
      </aside>
    </form>
  );
}
