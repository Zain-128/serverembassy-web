import type { Metadata } from "next";
import { Building2, FileSpreadsheet, Landmark, Search, ShieldCheck, Truck } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { breadcrumbJsonLd } from "@/lib/seo";
import BulkQuoteForm from "./BulkQuoteForm";

export const metadata: Metadata = {
  title: "B2B Procurement & Bulk IT Hardware Quotes",
  description:
    "Volume pricing on enterprise servers, memory, drives, switches and optics. Send your BOM for a quote; pay by card, ACH or wire transfer.",
  alternates: { canonical: "/b2b-procurement" },
};

// Every claim here mirrors /faq and the shipping/returns policies.
const BENEFITS = [
  { icon: FileSpreadsheet, title: "Quote your whole BOM", body: "Send a parts list and get one quote. Bulk and wholesale orders are priced by quotation." },
  { icon: Search, title: "Hard-to-find & end-of-life parts", body: "We source new, certified refurbished and EOL hardware for legacy and current platforms." },
  { icon: ShieldCheck, title: "Tested before it ships", body: "Certified refurbished hardware is tested and sold with a 30-day replacement window." },
  { icon: Landmark, title: "Pay the way finance wants", body: "Major credit cards via Stripe, plus ACH and bank wire for enterprise orders." },
  { icon: Truck, title: "Freight & international", body: "Expedited and freight options in the US; we also ship internationally." },
  { icon: Building2, title: "Built for IT teams", body: "Data centers, MSPs and in-house IT teams buying for multiple sites." },
];

export default function B2bProcurementPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "B2B Procurement", path: "/b2b-procurement" }])),
        }}
      />
      <PageBanner
        eyebrow="B2B procurement"
        title="Bulk IT hardware, one quote"
        description="Send us your bill of materials and a hardware specialist will price it: servers, memory, drives, switches, optics and power."
        crumbs={[{ label: "Home", href: "/" }, { label: "B2B Procurement" }]}
      />

      <section className="bg-white">
        <div className="container-se py-12 md:py-16">
          <h2 className="font-display text-xl font-bold uppercase tracking-[0.04em] text-[#0066ff] sm:text-2xl">Why buy with us</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, body }, i) => (
              <ScrollReveal key={title} delay={i * 0.05} y={24}>
                <div className="group h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#0066ff]/30 hover:shadow-md">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-[#0066ff] transition group-hover:bg-[#0066ff] group-hover:text-white">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 text-sm font-bold uppercase tracking-[0.05em] text-[#0b1220]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="quote" className="bg-[#f6f9fd]">
        <div className="container-se grid gap-10 py-12 md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-xl font-bold uppercase tracking-[0.04em] text-[#0066ff] sm:text-2xl">Request a bulk quote</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Paste part numbers with quantities, one per line. Include condition (new or refurbished) and any target price.
            </p>
            <p className="mt-6 rounded-2xl border border-line bg-white p-5 text-sm text-slate-500">
              <span className="block font-bold text-navy">Wire &amp; ACH</span>
              For large or high-value orders, wire and ACH details are provided at checkout or on your invoice from our sales desk.
            </p>
          </div>
          <div className="lg:col-span-8">
            <BulkQuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
