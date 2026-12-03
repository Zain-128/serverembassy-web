import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2, HardDrive, MemoryStick, Network, Plug, RefreshCcw, Search, Server, ShieldCheck } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import ContactStrip from "@/components/ui/ContactStrip";
import ScrollReveal from "@/components/ScrollReveal";
import { getStoreSettings } from "@/lib/api/store";
import { STORE_CONTACT } from "@/lib/constants/contact";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Power Line Devices — trusted enterprise IT hardware supplier sourcing servers, networking, and storage.",
  alternates: { canonical: "/about" },
};

const STATS = [
  ["2024", "Founded"],
  ["500+", "B2B clients served"],
  ["Servers, storage & SAN", "Inventory access"],
  ["Nationwide", "Fast order fulfillment"],
];

const APPROACH = [
  { icon: Search, title: "We find the part", body: "New, certified refurbished and end-of-life hardware, matched to the part number you need." },
  { icon: ShieldCheck, title: "We test it", body: "Certified refurbished hardware is tested, repaired if needed, and sold with a 30-day replacement window." },
  { icon: RefreshCcw, title: "We stand behind it", body: "If something isn't right, request an RMA within 30 days of delivery." },
];

const RANGE = [
  { icon: Server, label: "Servers", href: "/shop/server-systems" },
  { icon: MemoryStick, label: "Server memory", href: "/shop/server-memory" },
  { icon: HardDrive, label: "Hard drives", href: "/shop/server-hard-drive" },
  { icon: Network, label: "Network switches", href: "/shop/network-switches" },
  { icon: Plug, label: "Power supplies", href: "/shop/power-supplies" },
  { icon: Building2, label: "Bulk orders", href: "/b2b-procurement" },
];

export default async function AboutPage() {
  const settings = await getStoreSettings().catch(() => null);
  const name = settings?.name ?? STORE_CONTACT.companyName;

  return (
    <>
      <PageBanner
        eyebrow="Enterprise IT hardware"
        title={`About ${name}`}
        description={`${(settings?.tagline || STORE_CONTACT.tagline).replace(/[.\s]+$/, "")}. We source new, certified refurbished, and end-of-life IT hardware for businesses that need the right part, fast.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <div className="container-se py-12 md:py-16">
        <dl className="grid overflow-hidden rounded-3xl border border-line bg-white sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(([value, label]) => (
            <div key={label} className="border-b border-line p-6 last:border-b-0 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
              <dd className="font-display text-2xl font-bold leading-tight tracking-tight text-navy">{value}</dd>
              <dt className="mt-1.5 text-sm text-muted">{label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-navy">How we work</h2>
          <ol className="divide-y divide-line border-y border-line">
            {APPROACH.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-5 py-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#0066ff] text-white">
                  <Icon size={21} />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-navy">{title}</h3>
                  <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-navy">What we supply</h2>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
            {RANGE.map(({ icon: Icon, label, href }) => (
              <Link
                key={label}
                href={href}
                className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-4 text-sm font-semibold text-navy transition hover:border-[#0066ff] sm:p-5 sm:text-base"
              >
                <Icon size={20} className="shrink-0 text-[#0066ff]" />
                {label}
                <ArrowUpRight size={16} className="ml-auto hidden text-muted transition group-hover:text-[#0066ff] sm:block" />
              </Link>
            ))}
          </div>
        </div>

        <ScrollReveal className="mt-16">
          <ContactStrip
            title="Connect with our team"
            text="Need custom server configurations, hardware advice, or bulk quotes? Reach out directly."
            phone={settings?.phone || undefined}
            email={settings?.email || undefined}
            address={settings?.address || undefined}
          />
        </ScrollReveal>
      </div>
    </>
  );
}
