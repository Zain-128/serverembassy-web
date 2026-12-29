"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { SelectField, TextField, TextareaField } from "@/components/ui/fields";
import { useCreateQuoteMutation } from "@/store/storeApi";
import { useToast } from "@/components/Toast";
import { trackLead } from "@/lib/analytics";

const TIMELINES = ["As soon as possible", "Within 2 weeks", "Within 30 days", "Planning / budgeting"];

export default function BulkQuoteForm() {
  const [createQuote, { isLoading }] = useCreateQuoteMutation();
  const { toast } = useToast();
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const bom = get("bom");
    const lines = bom.split("\n").map((l) => l.trim()).filter(Boolean);

    try {
      await createQuote({
        name: get("name"),
        email: get("email"),
        phone: get("phone") || undefined,
        company: get("company") || undefined,
        partNumber: lines[0]?.slice(0, 120),
        message: [
          "B2B BULK QUOTE REQUEST",
          `Line items: ${lines.length}`,
          `Timeline: ${get("timeline")}`,
          `Ship to: ${get("shipTo") || "n/a"}`,
          "",
          "Bill of materials:",
          bom,
          "",
          get("notes"),
        ].join("\n"),
      }).unwrap();
      trackLead("b2b_bulk_quote", { line_items: lines.length });
      setSent(true);
    } catch {
      toast("We couldn't send your quote request. Please try again or email us.", "error");
    }
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-white p-10 text-center shadow-card">
        <CheckCircle2 size={48} className="mx-auto text-[#0066ff]" />
        <h3 className="mt-4 font-display text-2xl font-bold text-navy">Quote request received</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">A hardware specialist will review your list and reply by email with pricing and availability.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
      <TextareaField
        label="Bill of materials"
        name="bom"
        required
        rows={7}
        placeholder={"Part number, quantity, condition\ne.g. 0B26014, 20, refurbished\nSFP-10G-SR, 48, new"}
      />
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <SelectField label="Timeline" name="timeline" defaultValue={TIMELINES[0]}>
          {TIMELINES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </SelectField>
        <TextField label="Ship-to city / country" name="shipTo" placeholder="e.g. Dallas, TX" />
        <TextField label="Full name" name="name" required autoComplete="name" />
        <TextField label="Company" name="company" required autoComplete="organization" />
        <TextField label="Work email" name="email" type="email" required autoComplete="email" />
        <TextField label="Phone" name="phone" type="tel" autoComplete="tel" />
        <TextareaField label="Notes" name="notes" rows={3} className="sm:col-span-2" placeholder="Target pricing, compatibility requirements, PO details…" />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0066ff] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,102,255,0.3)] transition hover:bg-[#0052cc] disabled:opacity-60 sm:w-auto"
      >
        {isLoading ? <Loader2 size={16} className="animate-spin" /> : null}
        Request bulk quote
      </button>
    </form>
  );
}
