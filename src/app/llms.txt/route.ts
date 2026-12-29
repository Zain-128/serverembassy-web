import { BLOG_POSTS } from "@/content/blog";
import { STORE_CONTACT } from "@/lib/constants/contact";
import { absoluteUrl } from "@/lib/seo";
import { CATEGORY_SEO } from "@/lib/seoKeywords";

// /llms.txt (https://llmstxt.org): a plain-Markdown summary of the site for AI
// assistants and answer engines. Static: built from facts already on the site
// (contact details, policies, category titles, blog guides). No API calls.
export const dynamic = "force-static";

// Core shop categories, in the order a buyer would look for them.
const CATEGORIES = [
  "server-memory",
  "server-hard-drive",
  "solid-state-drives",
  "hard-drives",
  "storage-devices",
  "server-systems",
  "processors",
  "raid-controllers",
  "network-interface-cards",
  "power-supplies",
  "network-switches",
  "routers",
  "transceiver",
  "firewalls",
  "security-appliances",
  "wireless-access-points",
  "ups",
  "power-distribution-unit-pdu",
];

export function GET() {
  const c = STORE_CONTACT;
  const categories = CATEGORIES.filter((slug) => CATEGORY_SEO[slug])
    .map((slug) => `- [${CATEGORY_SEO[slug].title}](${absoluteUrl(`/shop/${slug}`)}): ${CATEGORY_SEO[slug].description}`)
    .join("\n");
  const guides = BLOG_POSTS.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.description}`).join("\n");

  const text = `# ${c.companyName}

> ${c.companyName} (powerlinedevices.com) is a US reseller of enterprise IT hardware: new, certified refurbished and end-of-life server parts, storage and networking equipment. Customers search by exact manufacturer part number (for example HPE spare/option numbers, Dell, Cisco, Lenovo/IBM, NetApp parts). Each product page lists the part number, brand, condition, price and stock status.

## Key facts
- Business address: ${c.address}
- Phone: ${c.phone} (${c.hours})
- Sales & orders: ${c.email}
- Requests for quote (bulk, hard-to-find and end-of-life parts): ${c.rfqEmail}
- Warranty: certified refurbished and used hardware has a 30-day replacement warranty; new parts have a 1-year manufacturer warranty. Details: ${absoluteUrl("/policies/warranty")}
- Returns: 30-day return window from confirmed delivery, RMA number required. Details: ${absoluteUrl("/policies/returns")}
- Shipping: ${absoluteUrl("/policies/shipping")}

## Shop by category
${categories}

## Buying guides
${guides}

## Pages
- [Shop all products](${absoluteUrl("/shop")})
- [Request a quote / B2B procurement](${absoluteUrl("/b2b-procurement")})
- [FAQ](${absoluteUrl("/faq")})
- [About](${absoluteUrl("/about")})
- [Contact](${absoluteUrl("/contact")})
- [Sitemap index (all product pages)](${absoluteUrl("/sitemap-index.xml")})
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
