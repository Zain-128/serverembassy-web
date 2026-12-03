import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Facebook, FileText, Instagram, Mail, MapPin, Phone } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import { getStoreSettings } from "@/lib/api/store";
import { STORE_CONTACT } from "@/lib/constants/contact";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Power Line Devices for enterprise IT hardware quotes, bulk orders, and technical inquiries.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getStoreSettings().catch(() => null);
  const phone = settings?.phone || STORE_CONTACT.phone;
  const phoneRaw = phone.replace(/[^\d+]/g, "") || STORE_CONTACT.phoneRaw;

  const details = [
    { icon: Phone, label: "Phone", value: phone, href: `tel:${phoneRaw}`, note: "Direct hardware desk" },
    { icon: Mail, label: "Orders and support", value: STORE_CONTACT.email, href: `mailto:${STORE_CONTACT.email}`, note: "Order tracking, receipts and general inquiries" },
    { icon: FileText, label: "Bulk quotes and RFQ", value: STORE_CONTACT.rfqEmail, href: `mailto:${STORE_CONTACT.rfqEmail}`, note: "Volume pricing and procurement bids" },
    { icon: MapPin, label: "Office", value: settings?.address || STORE_CONTACT.address },
    { icon: Clock, label: "Hours", value: settings?.hours || STORE_CONTACT.hours, note: "Online order processing 24/7" },
  ];

  return (
    <>
      <PageBanner
        eyebrow="Contact"
        title="Get in touch"
        description="Talk directly to an enterprise hardware specialist for quotes, custom configurations, bulk orders, or order status. Real humans answer our phones."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <div className="container-se grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div className="order-2 lg:order-1">
          <dl className="divide-y divide-line border-y border-line">
            {details.map(({ icon: Icon, label, value, href, note }) => (
              <div key={label} className="flex gap-4 py-5">
                <Icon size={20} className="mt-0.5 shrink-0 text-[#0066ff]" />
                <div className="min-w-0">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="mt-0.5 break-words font-semibold text-navy">
                    {href ? (
                      <a href={href} className="transition hover:text-[#0066ff]">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                  {note ? <dd className="mt-0.5 text-xs text-muted">{note}</dd> : null}
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex gap-3">
            {[
              { href: STORE_CONTACT.social.facebook, label: "Facebook", icon: Facebook },
              { href: STORE_CONTACT.social.instagram, label: "Instagram", icon: Instagram },
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-[#0066ff] hover:text-[#0066ff]"
              >
                <Icon size={15} /> {label}
              </a>
            ))}
          </div>
        </div>

        <div className="order-1 rounded-3xl border border-line bg-white p-6 shadow-card sm:p-9 lg:order-2">
          <h2 className="font-display text-2xl font-bold tracking-tight text-navy">Send us a message</h2>
          <p className="mt-1 text-sm text-muted">Fill out the details below and a team member will follow up with you.</p>
          <div className="mt-7">
            <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-page" />}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </div>
    </>
  );
}
