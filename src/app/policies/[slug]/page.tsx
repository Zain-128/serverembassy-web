import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageBanner from "@/components/ui/PageBanner";
import ContactStrip from "@/components/ui/ContactStrip";
import { getCmsPageBySlug } from "@/lib/api/store";
import { STORE_CONTACT } from "@/lib/constants/contact";
import { breadcrumbJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

// Meta descriptions per policy; wording follows the policy text below.
const POLICY_DESCRIPTIONS: Record<string, string> = {
  shipping:
    "Power Line Devices shipping policy: in-stock orders are processed within 1–2 business days, free ground shipping on qualifying US orders over $199, and international shipping on request.",
  returns:
    "Return enterprise IT hardware within 30 days of delivery. Get an RMA number before shipping; certified refurbished items carry a 30-day replacement warranty.",
  "terms-of-service":
    "Terms of Service for buying enterprise servers, storage and networking hardware from Power Line Devices: orders, quotes, pricing, payment and liability.",
  terms:
    "Terms of Service for buying enterprise servers, storage and networking hardware from Power Line Devices: orders, quotes, pricing, payment and liability.",
  warranty:
    "Power Line Devices warranty: certified refurbished and used hardware carries a 30-day replacement warranty; new parts carry a 1-year manufacturer warranty.",
  "privacy-policy":
    "How Power Line Devices collects, uses and protects customer and order information. We do not sell, rent or trade your personal information.",
};

/** First sentences of a policy body, trimmed to a meta-description length. */
function summarize(body: string) {
  const text = body.replace(/^#+\s.*$/gm, "").replace(/^-\s/gm, "").replace(/\s+/g, " ").trim();
  return text.length > 155 ? `${text.slice(0, 152).replace(/\s+\S*$/, "")}…` : text;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getCmsPageBySlug(slug).catch(() => null);
  const title = page?.title || FALLBACK_POLICIES[slug]?.title;
  if (!title) return {};
  const body = page?.body || FALLBACK_POLICIES[slug]?.body || "";
  return {
    title,
    description: POLICY_DESCRIPTIONS[slug] ?? (body ? summarize(body) : undefined),
    alternates: { canonical: `/policies/${slug}` },
  };
}

function renderInlineLinks(text: string) {
  // Replace email and phone with clickable links
  const parts = text.split(/(info@powerlinedevices\.com|\(321\)\s*788-5899)/g);
  return parts.map((part, idx) => {
    if (part === "info@powerlinedevices.com") {
      return (
        <a key={idx} href={`mailto:${part}`} className="font-semibold text-[#0066ff] hover:underline">
          {part}
        </a>
      );
    }
    if (/\(321\)\s*788-5899/.test(part)) {
      return (
        <a key={idx} href={`tel:${STORE_CONTACT.phoneRaw}`} className="font-semibold text-[#0066ff] hover:underline">
          {part}
        </a>
      );
    }
    return part;
  });
}

type PolicyBlock = { kind: "h2" | "p"; text: string } | { kind: "ul"; items: string[] };

/**
 * Policy bodies are plain text with "## " headings and "- " bullets. They are
 * read line by line, so a heading directly above its paragraph still works.
 */
function parsePolicy(body: string): PolicyBlock[] {
  const blocks: PolicyBlock[] = [];
  let gap = true;
  for (const raw of body.replace(/\r/g, "").split("\n")) {
    const line = raw.trim();
    const last = blocks[blocks.length - 1];
    if (!line) {
      gap = true;
    } else if (line.startsWith("#")) {
      blocks.push({ kind: "h2", text: line.replace(/^#+\s*/, "") });
      gap = true;
    } else if (line.startsWith("- ")) {
      if (last?.kind === "ul") last.items.push(line.slice(2));
      else blocks.push({ kind: "ul", items: [line.slice(2)] });
      gap = true;
    } else if (!gap && last?.kind === "p") {
      last.text += ` ${line}`;
    } else {
      blocks.push({ kind: "p", text: line });
      gap = false;
    }
  }
  return blocks;
}

const anchor = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function PolicyBody({ blocks }: { blocks: PolicyBlock[] }) {
  return (
    <div className="max-w-2xl leading-relaxed text-muted">
      {blocks.map((b, i) => {
        if (b.kind === "h2") {
          return (
            <h2 key={i} id={anchor(b.text)} className="mt-10 scroll-mt-48 font-display text-xl font-bold tracking-tight text-navy first:mt-0">
              {b.text}
            </h2>
          );
        }
        if (b.kind === "ul") {
          return (
            <ul key={i} className="mt-3 list-disc space-y-2 pl-5 marker:text-[#0066ff]">
              {b.items.map((item, j) => (
                <li key={j}>{renderInlineLinks(item)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="mt-3">
            {renderInlineLinks(b.text)}
          </p>
        );
      })}
    </div>
  );
}

const POLICY_NAV = [
  { slug: "shipping", label: "Shipping" },
  { slug: "returns", label: "Returns" },
  { slug: "terms-of-service", label: "Terms of service" },
  { slug: "privacy-policy", label: "Privacy" },
];

const FALLBACK_POLICIES: Record<string, { title: string; body: string }> = {
  shipping: {
    title: "Shipping Policy",
    body: `## Order Fulfillment & Processing
In-stock orders are processed and prepared for dispatch within 1–2 business days (Monday through Friday, excluding federal holidays).

## Shipping Methods & Domestic Delivery
Orders are shipped via major national carriers (including FedEx and UPS) or certified freight carriers for heavy rack-mount equipment.
- Standard Ground Shipping: Typically delivers within 3–5 business days across the continental United States.
- Free Shipping: Orders qualifying over $199 unlock complimentary standard ground shipping. For orders under $199, standard shipping is calculated at checkout.
- Retail Promotions Policy: Free shipping, discounts and all other promotions apply solely to e-commerce and retail orders, not to bulk or wholesale orders, which are priced by quotation.
- Freight Deliveries: Palletized or multi-node server orders require freight handling. Our logistics team will coordinate dispatch details upon order confirmation.

## Tracking & Order Status
A carrier tracking number is generated and sent to your order email address as soon as your shipment is dispatched.

## Custom Shipping Inquiries
If you have special shipping instructions, dock delivery requirements, or international shipping inquiries, please contact our support desk directly at (321) 788-5899 or email info@powerlinedevices.com before placing your order.`,
  },
  warranty: {
    title: "Warranty Policy",
    body: `## Certified Refurbished & Used Hardware: 30-Day Replacement Warranty
Certified refurbished and used hardware includes a 30-day hardware replacement warranty from the date of confirmed delivery. If a component fails under normal operating conditions within 30 days of delivery, our support team will replace the unit or issue a refund.

## New Parts: 1-Year Manufacturer Warranty
New parts carry a 1-year manufacturer warranty.

## How to Make a Warranty Claim
- Contact customer support with your order number, the part number and a short description of the fault.
- We will issue a Return Merchandise Authorization (RMA) number. Items returned without an RMA number cannot be accepted.
- For verified defective hardware, Power Line Devices covers return shipping and provides a prepaid return label.

## Returns
For returns that are not warranty claims, see our Return Policy: a 30-day return window from the date of confirmed delivery, with an RMA number required.

## Contact
To start a warranty claim, call (321) 788-5899 or email info@powerlinedevices.com.`,
  },
  returns: {
    title: "Return Policy",
    body: `## 30-Day Return Window & RMA Authorization
We offer a 30-day return window from the date of confirmed delivery. Before returning any equipment, you must contact our support desk to receive a Return Merchandise Authorization (RMA) number. Returns received without an RMA number cannot be accepted.

## Condition & Eligibility
- Items must be returned in their original condition with all serial numbers, manufacturer tags, and warranty seals intact.
- All original power cables, brackets, transceivers, and packaging materials must be included with the return.
- If you receive a defective or incorrect item, contact our team immediately and we will provide a replacement or full refund.

## Return Shipping Fees
Customers are responsible for return shipping costs for standard discretionary returns or customer-initiated exchanges. For verified defective hardware or items shipped in error, Power Line Devices covers return shipping and provides a prepaid return label.

## Warranty Coverage
Certified refurbished and used hardware items include a 30-day hardware replacement warranty. If a component experiences a hardware failure under normal operating conditions within 30 days of delivery, our support team will replace the unit or issue a refund.

## Refund Process
Once returned items are received and inspected, approved refunds will be processed back to your original payment method within 3–5 business days.

## Requesting a Return
To initiate a return or warranty inquiry, please contact customer support at (321) 788-5899 or email info@powerlinedevices.com with your order number and item details.`,
  },
  "terms-of-service": {
    title: "Terms of Service",
    body: `## Agreement to Terms
These Terms of Service ("Terms") govern your access to and use of the Power Line Devices website and your purchase of enterprise hardware products from us. By placing an order, requesting a quotation, or accessing this site, you agree to be bound by these Terms.

## Products & Pricing Integrity
We specialize in certified refurbished, used, and new enterprise IT hardware, including servers, storage systems, networking switches, and enterprise components. Every product listing displays its tested condition and 30-day replacement warranty. We make every effort to display accurate inventory and pricing, but reserve the right to correct typographical or clerical errors and cancel affected orders prior to fulfillment.

## Retail Promotions & Wholesale Policy
Free shipping, discounts and all other promotions apply solely to e-commerce and retail orders, not to bulk or wholesale orders, which are priced by quotation.

## Orders & Payment Methods
We accept payment by credit card and ACH via Stripe, as well as direct bank wire transfer for high-volume enterprise orders. An order is not confirmed until inventory is reserved and payment verification is complete. We reserve the right to decline or cancel orders suspected of unauthorized payment or reseller fraud.

## Shipping & Delivery
Orders are dispatched via FedEx, UPS, or certified freight carriers. Standard ground shipping is provided for continental US deliveries. Risk of loss passes upon confirmed delivery to the carrier.

## Warranty & 30-Day RMA
All certified hardware is bench-tested prior to shipment and backed by our 30-day hardware replacement warranty. Returns require an authorized Return Merchandise Authorization (RMA) number.

## Limitation of Liability & Governing Law
These Terms are governed by and construed in accordance with the laws of the State of Florida, without regard to conflict-of-law principles. Any legal proceedings arising from these Terms shall be held in the state or federal courts located in Orange County, Florida.

## Contact Information
For questions regarding these Terms, contact us at info@powerlinedevices.com or call (321) 788-5899. Power Line Devices, 1317 Edgewater Dr Suite #6089, Orlando, FL 32804.`,
  },
  terms: {
    title: "Terms of Service",
    body: `## Agreement to Terms
These Terms of Service ("Terms") govern your access to and use of the Power Line Devices website and your purchase of enterprise hardware products from us. By placing an order, requesting a quotation, or accessing this site, you agree to be bound by these Terms.

## Products & Pricing Integrity
We specialize in certified refurbished, used, and new enterprise IT hardware, including servers, storage systems, networking switches, and enterprise components. Every product listing displays its tested condition and 30-day replacement warranty. We make every effort to display accurate inventory and pricing, but reserve the right to correct typographical or clerical errors and cancel affected orders prior to fulfillment.

## Retail Promotions & Wholesale Policy
Free shipping, discounts and all other promotions apply solely to e-commerce and retail orders, not to bulk or wholesale orders, which are priced by quotation.

## Orders & Payment Methods
We accept payment by credit card and ACH via Stripe, as well as direct bank wire transfer for high-volume enterprise orders. An order is not confirmed until inventory is reserved and payment verification is complete. We reserve the right to decline or cancel orders suspected of unauthorized payment or reseller fraud.

## Shipping & Delivery
Orders are dispatched via FedEx, UPS, or certified freight carriers. Standard ground shipping is provided for continental US deliveries. Risk of loss passes upon confirmed delivery to the carrier.

## Warranty & 30-Day RMA
All certified hardware is bench-tested prior to shipment and backed by our 30-day hardware replacement warranty. Returns require an authorized Return Merchandise Authorization (RMA) number.

## Limitation of Liability & Governing Law
These Terms are governed by and construed in accordance with the laws of the State of Florida, without regard to conflict-of-law principles. Any legal proceedings arising from these Terms shall be held in the state or federal courts located in Orange County, Florida.

## Contact Information
For questions regarding these Terms, contact us at info@powerlinedevices.com or call (321) 788-5899. Power Line Devices, 1317 Edgewater Dr Suite #6089, Orlando, FL 32804.`,
  },
  "privacy-policy": {
    title: "Privacy Policy",
    body: `## Privacy Commitment
Power Line Devices respects your privacy. This policy outlines how we handle customer and order information. We do not sell, rent, or trade your personal information to third parties.

## Information We Collect
- Contact Information: Name, business email address, phone number, and company name provided during registration, checkout, or quote submission.
- Order & Shipping Details: Delivery addresses, billing information, and ordered hardware specifications.
- Payment Processing: Credit card details are handled securely by Stripe under strict PCI-DSS Level 1 compliance. Power Line Devices never stores raw payment card numbers.

## Use of Information
We use your information solely to process orders, fulfill shipments, issue tracking notifications, process RMA warranty requests, and respond to sales inquiries.

## Contact Privacy Office
If you have any questions regarding our privacy practices or wish to request data deletion, contact us at info@powerlinedevices.com or call (321) 788-5899.`,
  },
};

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let page = await getCmsPageBySlug(slug).catch(() => null);

  const fallback = FALLBACK_POLICIES[slug];
  if (!page && fallback) {
    page = { slug, title: fallback.title, body: fallback.body };
  } else if (!page) {
    notFound();
  }

  // If page body is a 1-sentence draft (less than 100 characters) and a detailed policy exists, use the detailed policy
  const effectiveBody =
    page.body && page.body.trim().length > 100
      ? page.body
      : fallback?.body || page.body;

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: page.title, path: `/policies/${page.slug}` },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(breadcrumbs)) }}
      />
      <PageBanner
        eyebrow="Policies"
        title={page.title}
        crumbs={[{ label: "Home", href: "/" }, { label: page.title }]}
      />
      <div className="container-se py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav aria-label="Policies" className="flex flex-wrap gap-2 lg:sticky lg:top-48 lg:flex-col lg:self-start">
            {POLICY_NAV.map((p) => (
              <Link
                key={p.slug}
                href={`/policies/${p.slug}`}
                aria-current={p.slug === slug ? "page" : undefined}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition lg:rounded-xl ${
                  p.slug === slug
                    ? "border-[#0066ff] bg-[#0066ff] text-white"
                    : "border-line bg-white text-navy hover:border-[#0066ff] hover:text-[#0066ff]"
                }`}
              >
                {p.label}
              </Link>
            ))}
          </nav>
          <PolicyBody blocks={parsePolicy(effectiveBody)} />
        </div>

        <div className="mt-16">
          <ContactStrip
            title="Questions about this policy?"
            text={`Our team is available to help with anything in our ${page.title.toLowerCase()}.`}
          />
        </div>
      </div>
    </>
  );
}
