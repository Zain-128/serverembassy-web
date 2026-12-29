"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { TextField } from "@/components/ui/fields";
import { useCreateQuoteMutation } from "@/store/storeApi";
import { trackLead } from "@/lib/analytics";

interface BulkInquiryProps {
  productTitle?: string;
  sku?: string;
  className?: string;
}

export default function BulkInquiryForm({ productTitle, sku, className = "" }: BulkInquiryProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    quantity: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [createQuote, { isLoading: isSubmitting }] = useCreateQuoteMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.quantity.trim()) return;

    try {
      await createQuote({
        name: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phoneNumber.trim() || undefined,
        partNumber: sku || productTitle,
        quantity: Math.max(1, parseInt(formData.quantity.replace(/\D/g, ""), 10) || 1),
        message: `Bulk Quote Request for ${productTitle ?? "Product"} (SKU: ${sku ?? "N/A"}) - Quantity: ${formData.quantity}`,
      }).unwrap();

      trackLead("bulk_inquiry", { part_number: sku || undefined });
      setSubmitted(true);
    } catch (err: unknown) {
      console.error("Bulk inquiry submission failed:", err);
      setErrorMessage("Could not submit your quote request. Please try again or contact us directly.");
    }
  };

  if (submitted) {
    return (
      <div className={`rounded-2xl border border-line bg-white p-6 ${className}`}>
        <CheckCircle2 size={36} className="text-[#0066ff]" />
        <h3 className="mt-3 text-lg font-bold text-navy">Quote request sent</h3>
        <p className="mt-1.5 text-sm text-muted">
          Thanks, {formData.fullName}. We received your request for {formData.quantity} units{sku ? ` of ${sku}` : ""}.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({ fullName: "", email: "", phoneNumber: "", quantity: "" });
          }}
          className="mt-4 text-sm font-semibold text-[#0066ff] hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  const set = (key: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({ ...formData, [key]: e.target.value });

  return (
    <form onSubmit={handleSubmit} className={`rounded-2xl border border-line bg-white p-6 ${className}`}>
      <h3 className="text-lg font-bold text-navy">Ordering in bulk?</h3>
      <p className="mt-1 text-sm text-muted">Request a quote and a hardware specialist will reach out.</p>
      {errorMessage ? (
        <p role="alert" className="mt-4 flex gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={16} className="mt-0.5 shrink-0" /> {errorMessage}
        </p>
      ) : null}
      <div className="mt-5 grid gap-4">
        <TextField label="Full name" required autoComplete="name" value={formData.fullName} onChange={set("fullName")} />
        <TextField label="Email" type="email" required autoComplete="email" value={formData.email} onChange={set("email")} />
        <div className="grid grid-cols-2 gap-3">
          <TextField label="Phone" type="tel" autoComplete="tel" value={formData.phoneNumber} onChange={set("phoneNumber")} />
          <TextField label="Quantity" required placeholder="e.g. 50" value={formData.quantity} onChange={set("quantity")} />
        </div>
      </div>
      <button type="submit" disabled={isSubmitting} className="btn btn-primary mt-5 w-full disabled:opacity-60">
        {isSubmitting ? "Sending…" : "Request bulk quote"}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Quotes are processed Monday through Friday, 9:00 AM – 6:00 PM EST, typically within 1–2 business hours.
      </p>
    </form>
  );
}
