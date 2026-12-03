import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { STORE_CONTACT } from "@/lib/constants/contact";

/** "Talk to us" band that closes the about, FAQ and policy pages. */
export default function ContactStrip({
  title,
  text,
  phone = STORE_CONTACT.phone,
  email = STORE_CONTACT.email,
  address = STORE_CONTACT.address,
}: {
  title: string;
  text: string;
  phone?: string;
  email?: string;
  address?: string;
}) {
  const items = [
    { icon: Phone, label: "Call", value: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    { icon: MapPin, label: "Office", value: address },
  ];
  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#06122b] via-[#0a1d45] to-[#0052d6] p-7 text-white sm:p-10">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-bold tracking-tight">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75">{text}</p>
        </div>
        <Link
          href="/contact"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#ffffff] px-5 py-2.5 text-sm font-bold text-[#0b1220] transition hover:bg-[#ffcc00]"
        >
          Send a message <ArrowRight size={15} />
        </Link>
      </div>
      <dl className="mt-7 grid gap-3 md:grid-cols-3">
        {items.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className="flex items-start gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
            <Icon size={18} className="mt-0.5 shrink-0 text-[#ffcc00]" />
            <div className="min-w-0">
              <dt className="text-xs text-white/60">{label}</dt>
              <dd className="mt-0.5 break-words text-sm font-semibold">
                {href ? (
                  <a href={href} className="hover:underline">
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
