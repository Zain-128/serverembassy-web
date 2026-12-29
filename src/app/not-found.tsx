import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Phone } from "lucide-react";
import NotFoundSearch from "@/components/NotFoundSearch";
import PageBanner from "@/components/ui/PageBanner";
import { STORE_CONTACT } from "@/lib/constants/contact";

// Shown for every 404: removed or unpublished products, unknown categories and
// broken links. The response stays HTTP 404 (so Google drops the dead URL
// instead of indexing this as a "soft 404"), but visitors get a way back into
// the catalog. No API calls, so it renders even when the API is down.

export const metadata: Metadata = {
  title: "Page not available",
  robots: { index: false, follow: true },
};

const CATEGORIES = [
  { slug: "server-memory", label: "Server Memory", note: "DDR3, DDR4 & DDR5 ECC" },
  { slug: "server-hard-drive", label: "Server Hard Drives", note: "SAS, SATA & NL-SAS" },
  { slug: "solid-state-drives", label: "Solid State Drives", note: "SAS, SATA & NVMe SSD" },
  { slug: "server-systems", label: "Servers", note: "PowerEdge, ProLiant & more" },
  { slug: "processors", label: "Processors", note: "Xeon & EPYC" },
  { slug: "raid-controllers", label: "RAID Controllers", note: "PERC, Smart Array, LSI" },
  { slug: "network-interface-cards", label: "Network Cards", note: "1GbE to 100GbE" },
  { slug: "power-supplies", label: "Power Supplies", note: "Hot-swap server PSUs" },
  { slug: "network-switches", label: "Network Switches", note: "Cisco, HPE, Juniper" },
  { slug: "transceiver", label: "Transceivers", note: "SFP, SFP+, QSFP" },
  { slug: "firewalls", label: "Firewalls", note: "Cisco ASA, FortiGate" },
  { slug: "routers", label: "Routers", note: "Enterprise & branch" },
];

const BRANDS = ["HPE", "Dell", "Cisco", "Lenovo", "IBM", "NetApp", "EMC", "Juniper", "Supermicro", "Samsung", "Seagate", "Intel"];

export default function NotFound() {
  return (
    <>
      <PageBanner
        eyebrow="Not available"
        title="This item is no longer listed"
        description="The product or page you were looking for has moved, sold out or was removed. Search the catalog below: we stock thousands of new, certified refurbished and end-of-life parts."
        crumbs={[{ label: "Home", href: "/" }, { label: "Not available" }]}
      >
        <NotFoundSearch />
      </PageBanner>

      <div className="container-se py-12 md:py-16">
        <section aria-labelledby="nf-cats">
          <div className="flex items-end justify-between gap-4">
            <h2 id="nf-cats" className="font-display text-xl font-black uppercase tracking-tight text-navy sm:text-2xl">
              Browse by category
            </h2>
            <Link href="/shop" className="hidden items-center gap-1 text-sm font-bold text-[#0066ff] hover:underline sm:flex">
              Shop all products <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/shop/${c.slug}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-line bg-page p-4 transition hover:-translate-y-0.5 hover:border-[#0066ff]/50 hover:shadow-[var(--shadow-card)]"
                >
                  <span className="font-bold text-navy">{c.label}</span>
                  <span className="mt-1 flex items-center justify-between gap-2 text-xs text-muted">
                    {c.note}
                    <ArrowRight size={14} className="shrink-0 text-[#0066ff] transition group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="nf-brands" className="mt-12">
          <h2 id="nf-brands" className="font-display text-xl font-black uppercase tracking-tight text-navy sm:text-2xl">
            Shop by brand
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {BRANDS.map((b) => (
              <li key={b}>
                <Link
                  href={`/shop?q=${encodeURIComponent(b)}`}
                  className="inline-block rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy transition hover:border-[#0066ff] hover:text-[#0066ff]"
                >
                  {b}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 grid gap-4 rounded-2xl border border-line bg-page p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
          <div>
            <h2 className="font-display text-lg font-black uppercase tracking-tight text-navy sm:text-xl">
              Can&apos;t find the part?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              We source hard-to-find and end-of-life hardware. Send us the part number and quantity and our team will get back to you with a quote.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row md:flex-col lg:flex-row">
            <Link
              href="/b2b-procurement"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0066ff] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0052cc]"
            >
              <FileText size={16} aria-hidden /> Request a quote
            </Link>
            <a
              href={`tel:${STORE_CONTACT.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-bold text-navy transition hover:border-[#0066ff] hover:text-[#0066ff]"
            >
              <Phone size={16} aria-hidden /> {STORE_CONTACT.phone}
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
