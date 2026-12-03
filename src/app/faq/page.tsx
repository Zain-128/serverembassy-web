import type { Metadata } from "next";
import { Plus } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import ContactStrip from "@/components/ui/ContactStrip";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

const anchor = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-");

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Common questions and answers regarding orders, shipping, payment methods, warranty, and returns at Power Line Devices.",
  alternates: { canonical: "/faq" },
};

const groups = [
  {
    title: "Shipping & Promotions",
    items: [
      ["Do you offer free shipping?", "Yes — qualifying US orders over $199 unlock free ground shipping. Expedited and freight options are also available."],
      ["Who is eligible for free shipping and promotional discounts?", "Free shipping, discounts and all other promotions apply solely to e-commerce and retail orders, not to bulk or wholesale orders, which are priced by quotation."],
      ["Do you ship internationally?", "Yes. Duties and taxes are paid by the customer unless quoted otherwise."],
    ],
  },
  {
    title: "Condition & warranty",
    items: [
      ["What is certified refurbished?", "Tested, repaired if needed, and sold with a 30-day replacement window."],
      ["How do returns work?", "Request an RMA within 30 days. Unused items may incur a restocking fee."],
    ],
  },
  {
    title: "Payments",
    items: [
      ["Which payment methods do you accept?", "We accept all major credit cards (Visa, MasterCard, American Express, Discover) processed securely via Stripe, as well as ACH payments and bank wire transfers for enterprise orders."],
      ["How do wire transfer and ACH payments work?", "For large volume or high-value enterprise hardware orders, wire and ACH transfer details are provided directly during checkout or by requesting an invoice through our sales desk."],
    ],
  },
];

export default function FaqPage() {
  const allFaqItems = groups.flatMap((g) => g.items.map(([q, a]) => ({ question: q, answer: a })));
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(allFaqItems)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(breadcrumbs)) }} />
      <PageBanner
        eyebrow="Help"
        title="Frequently asked questions"
        description="Quick answers about hardware purchasing, warranties, shipping, and payment terms."
        crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <div className="container-se py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav aria-label="FAQ topics" className="flex flex-wrap gap-2 lg:sticky lg:top-48 lg:flex-col lg:self-start">
            {groups.map((g) => (
              <a
                key={g.title}
                href={`#${anchor(g.title)}`}
                className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-[#0066ff] hover:text-[#0066ff] lg:rounded-xl"
              >
                {g.title}
              </a>
            ))}
          </nav>

          <div className="space-y-12">
            {groups.map((group) => (
              <section key={group.title} id={anchor(group.title)} className="scroll-mt-48">
                <h2 className="font-display text-2xl font-bold tracking-tight text-navy">{group.title}</h2>
                <div className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
                  {group.items.map(([q, a]) => (
                    <details key={q} className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold text-navy transition hover:text-[#0066ff] [&::-webkit-details-marker]:hidden">
                        {q}
                        <Plus size={18} className="shrink-0 text-[#0066ff] transition-transform duration-300 group-open:rotate-45" />
                      </summary>
                      <p className="max-w-2xl px-5 pb-5 text-sm leading-relaxed text-muted">{a}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <ContactStrip
            title="Still have questions?"
            text="Our team is available Monday through Friday to answer technical questions and configure custom quotes."
          />
        </div>
      </div>
    </>
  );
}
