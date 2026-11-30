import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardList, PackageOpen, RotateCcw, ShieldCheck } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import { STORE_CONTACT } from "@/lib/constants/contact";
import { breadcrumbJsonLd } from "@/lib/seo";
import RmaForm from "./RmaForm";

export const metadata: Metadata = {
  title: "RMA Request: Returns & Warranty Claims",
  description:
    "Start a return or warranty replacement for enterprise IT hardware bought from Power Line Devices. Request an RMA within 30 days of delivery.",
  alternates: { canonical: "/rma" },
};

// Steps follow the returns policy at /policies/returns.
const STEPS = [
  { icon: ClipboardList, title: "Submit the form", body: "Tell us the order number, part and what went wrong." },
  { icon: ShieldCheck, title: "Get your RMA number", body: "Our team reviews the request and replies with an RMA number and instructions." },
  { icon: PackageOpen, title: "Ship it back", body: "Pack the item securely and mark the RMA number on the box." },
  { icon: RotateCcw, title: "Replacement or refund", body: "We inspect the return and process the replacement or refund." },
];

export default function RmaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "RMA Request", path: "/rma" }])),
        }}
      />
      <PageBanner
        eyebrow="Returns & warranty"
        title="Request an RMA"
        description="Request a Return Merchandise Authorization within 30 days of delivery. Certified refurbished and used hardware carries a 30-day hardware replacement warranty."
        crumbs={[{ label: "Home", href: "/" }, { label: "RMA Request" }]}
      />

      <div className="container-se grid gap-10 py-12 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <h2 className="font-display text-lg font-bold uppercase tracking-[0.04em] text-[#0066ff]">How it works</h2>
          <ol className="mt-6 space-y-5">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="flex gap-4">
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-[#0066ff]">
                  <Icon size={20} />
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-[#0066ff] text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <span>
                  <span className="block text-sm font-bold text-navy">{title}</span>
                  <span className="mt-0.5 block text-sm text-muted">{body}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-2xl border border-line bg-white p-5 text-sm shadow-xs">
            <p className="font-bold text-navy">Good to know</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-muted">
              <li>Returns need an approved RMA number before shipping.</li>
              <li>Unused items may incur a restocking fee.</li>
              <li>
                Full terms are in our{" "}
                <Link href="/policies/returns" className="font-semibold text-[#0066ff] hover:underline">
                  returns policy
                </Link>
                .
              </li>
            </ul>
            <p className="mt-4 text-muted">
              Questions? Call{" "}
              <a href={`tel:${STORE_CONTACT.phoneRaw}`} className="font-semibold text-navy hover:text-[#0066ff]">
                {STORE_CONTACT.phone}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${STORE_CONTACT.email}`} className="font-semibold text-navy hover:text-[#0066ff]">
                {STORE_CONTACT.email}
              </a>
              .
            </p>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <RmaForm />
        </div>
      </div>
    </>
  );
}
