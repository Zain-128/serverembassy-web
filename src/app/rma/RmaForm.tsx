"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { SelectField, TextField, TextareaField } from "@/components/ui/fields";
import { useCreateQuoteMutation } from "@/store/storeApi";
import { useToast } from "@/components/Toast";

const REASONS = [
  "Defective / dead on arrival",
  "Wrong item shipped",
  "Damaged in transit",
  "Ordered the wrong part",
  "Other",
];
const RESOLUTIONS = ["Replacement", "Refund", "Exchange for a different part"];

export default function RmaForm() {
  const [createQuote, { isLoading }] = useCreateQuoteMutation();
  const { toast } = useToast();
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const qty = Number(get("quantity")) || 1;

    const message = [
      "RMA REQUEST",
      `Order number: ${get("order")}`,
      `Part / SKU: ${get("part")}`,
      `Serial number(s): ${get("serial") || "n/a"}`,
      `Quantity: ${qty}`,
      `Reason: ${get("reason")}`,
      `Requested resolution: ${get("resolution")}`,
      "",
      get("details"),
    ].join("\n");

    try {
      await createQuote({
        name: get("name"),
        email: get("email"),
        phone: get("phone") || undefined,
        company: get("company") || undefined,
        partNumber: get("part"),
        quantity: qty,
        message,
      }).unwrap();
      setSent(true);
    } catch {
      toast("We couldn't send your RMA request. Please try again or call us.", "error");
    }
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-line bg-white p-10 text-center shadow-card">
        <CheckCircle2 size={48} className="mx-auto text-[#0066ff]" />
        <h2 className="mt-4 font-display text-2xl font-bold text-navy">RMA request received</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          Our team will review it and email your RMA number and return instructions. Please don&apos;t ship anything until you have the RMA number.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
      <h2 className="font-display text-xl font-bold text-navy">Return details</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <TextField label="Order number" name="order" required placeholder="From your order confirmation" />
        <TextField label="Part number / SKU" name="part" required placeholder="e.g. 0B26014" />
        <TextField label="Serial number(s)" name="serial" placeholder="Optional" />
        <TextField label="Quantity" name="quantity" type="number" min={1} defaultValue={1} required />
        <SelectField label="Reason for return" name="reason" required defaultValue="">
          <option value="" disabled>
            Select a reason
          </option>
          {REASONS.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </SelectField>
        <SelectField label="Requested resolution" name="resolution" required defaultValue={RESOLUTIONS[0]}>
          {RESOLUTIONS.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </SelectField>
        <TextareaField
          label="What happened?"
          name="details"
          required
          rows={4}
          className="sm:col-span-2"
          placeholder="Describe the issue, error codes or diagnostic results."
        />
      </div>

      <h2 className="mt-10 font-display text-xl font-bold text-navy">Your contact details</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <TextField label="Full name" name="name" required autoComplete="name" />
        <TextField label="Company" name="company" autoComplete="organization" />
        <TextField label="Email" name="email" type="email" required autoComplete="email" />
        <TextField label="Phone" name="phone" type="tel" autoComplete="tel" placeholder="(321) 555-0199" />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0066ff] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,102,255,0.3)] transition hover:bg-[#0052cc] disabled:opacity-60 sm:w-auto"
      >
        {isLoading ? <Loader2 size={16} className="animate-spin" /> : null}
        Submit RMA request
      </button>
    </form>
  );
}
