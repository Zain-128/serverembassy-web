import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "cisco-catalyst-9300-replace-2960x-3850",
  metaTitle: "Replace Cisco 2960-X & 3850 with Catalyst 9300: Guide",
  title: "Replacing Cisco Catalyst 2960-X and 3850 Switches with Catalyst 9300 (and the Alternatives)",
  description:
    "Catalyst 2960-X and 3850 are end of sale. How to size a Cisco Catalyst 9300 or 9200 refresh: uplinks, PoE, licensing, plus Juniper and Aruba options.",
  excerpt:
    "Catalyst 2960-X, 3650 and 3850 access switches are at or past end of support. Here's how to size a Catalyst 9300 refresh, and when Juniper, Aruba or Arista make more sense.",
  datePublished: "2026-11-29",
  topic: "Network Switches",
  primaryKeyword: "Cisco Catalyst 9300",
  keywords: [
    "Catalyst 9300 vs 3850",
    "Cisco 2960-X replacement",
    "Catalyst 9200",
    "Cisco Nexus",
    "refurbished Cisco switches",
    "PoE switch",
    "Juniper EX switch",
    "Aruba switch",
  ],
  brands: ["Cisco", "Juniper", "Arista", "Aruba Networks", "Dell", "HPE"],
  categories: [
    { name: "Network Switches", slug: "network-switches" },
    { name: "Switch Modules", slug: "switch-modules" },
    { name: "Transceivers", slug: "transceiver" },
  ],
  image: "/images/categories/network-switches.webp",
  imageAlt: "Enterprise rack-mount network switch",
  body: [
    {
      type: "p",
      text: "For a decade the **Cisco Catalyst 2960-X** (access) and **Catalyst 3650/3850** (access and distribution) were the backbone of campus networks. All of them have reached end of sale and are at or near their last date of support, so the most common switching project today is a refresh to the **Catalyst 9000** family, most often the **Catalyst 9300**.",
    },
    { type: "h2", text: "Which Catalyst 9000 model replaces what?" },
    {
      type: "table",
      head: ["Legacy switch", "Typical replacement", "Why"],
      rows: [
        ["Catalyst 2960-X / 2960-XR", "Catalyst 9200 / 9200L", "Fixed access, PoE+, limited stacking, lower cost"],
        ["Catalyst 3650", "Catalyst 9300L or 9200", "Fixed uplinks, stacking, good value"],
        ["Catalyst 3850", "Catalyst 9300", "Modular uplinks, StackWise-480, UPOE and mGig options"],
        ["Catalyst 4500-E (access)", "Catalyst 9400", "Chassis, high port density"],
      ],
    },
    { type: "h2", text: "Choosing a Catalyst 9300 configuration" },
    {
      type: "ul",
      items: [
        "**Port count and PoE:** for example C9300-24P / C9300-48P (PoE+), C9300-48U (UPOE, 60 W) or C9300-48UXM (multigigabit for Wi-Fi 6 access points).",
        "**Uplink module:** C9300-NM-4G (1G), C9300-NM-8X (10G), C9300-NM-2Y (25G) or C9300-NM-2Q (40G). Pair them with the right [transceivers](/shop/transceiver).",
        "**Power supplies:** size the PoE budget, then add a second PSU for redundancy (for example PWR-C1-715WAC or PWR-C1-1100WAC).",
        "**Stacking:** StackWise-480 cables and StackPower if you are building a stack.",
      ],
    },
    {
      type: "callout",
      title: "Licensing",
      text: "New Catalyst 9000 switches are sold with a Network Essentials or Network Advantage licence plus a term-based DNA subscription. When buying refurbished, confirm which licence level is installed and how Smart Licensing will be handled on your account.",
    },
    { type: "h2", text: "Data center: Nexus instead of Catalyst" },
    {
      type: "p",
      text: "For server and storage networks, Cisco's line is **Nexus**, for example Nexus 9300 leaf switches with 10/25G downlinks and 40/100G uplinks. Catalyst is built for campus features such as PoE, stacking and user access. Nexus is built for low latency, VXLAN/EVPN and high port density.",
    },
    { type: "h2", text: "Sizing the PoE budget" },
    {
      type: "p",
      text: "Add up the real draw of what you'll plug in, not the port count. A floor of 40 Wi-Fi 6 access points at roughly 20–25 W each, plus 100 IP phones at 5–7 W, needs well over 1,000 W of PoE. That means a 1100 W PSU per switch (or StackPower across the stack) and a second PSU for redundancy. UPOE ports (60 W) matter for PTZ cameras, thin clients and some Wi-Fi 6E/7 APs.",
    },
    { type: "h2", text: "Migration checklist" },
    {
      type: "ol",
      items: [
        "Export running configs and map every port: VLAN, voice VLAN, PoE, port-security and 802.1X settings.",
        "Convert configs to IOS XE. Most Catalyst 3850 configs carry over with minor changes; 2960-X configs need review.",
        "Order uplink optics to match the new uplink module and the existing distribution switch. See our [transceiver guide](/blog/sfp-vs-qsfp-transceiver-guide).",
        "Pre-stage stacks on the bench: matching IOS XE version, stack priority and licence level.",
        "Swap in a maintenance window, one closet at a time, keeping the old switches as rollback for a week.",
        "Keep one spare switch and PSU per model. Our [spare-parts guide](/blog/server-spare-parts-strategy-third-party-maintenance) shows how many.",
      ],
    },
    { type: "h2", text: "Alternatives worth pricing" },
    {
      type: "ul",
      items: [
        "**Juniper EX** (for example EX3400 / EX4300 / EX4400): strong campus switching on Junos, often attractive on refurbished pricing.",
        "**Aruba CX** (HPE): popular with Aruba wireless estates.",
        "**Arista 7000-series:** low-latency data center switching with a single EOS image across platforms.",
        "**Dell PowerSwitch** and **HPE** switches: common in server-heavy environments.",
      ],
    },
    { type: "h2", text: "New or refurbished?" },
    {
      type: "p",
      text: "Refurbished **Catalyst 9300** and **Nexus** switches have become a mainstream way to stretch refresh budgets, especially while memory and component shortages push up the cost of new hardware. Ask for the IOS XE version, licence level, PoE test results and included power supplies and fans.",
    },
    {
      type: "p",
      text: "Shop [network switches](/shop/network-switches) and [switch modules](/shop/switch-modules), or [request a quote](/contact?subject=Switch+Refresh+Quote) with your current switch list and we'll map replacements port for port.",
    },
  ],
  faqs: [
    {
      question: "What replaces the Cisco Catalyst 3850?",
      answer: "The Catalyst 9300 is the direct successor, with modular uplinks, StackWise-480 stacking and PoE+/UPOE options.",
    },
    {
      question: "What replaces the Cisco Catalyst 2960-X?",
      answer: "The Catalyst 9200 and 9200L are the usual replacements for fixed access switching. Choose the 9300 if you need modular uplinks or higher stacking bandwidth.",
    },
    {
      question: "Can I stack a Catalyst 9300 with a 3850?",
      answer: "No. Catalyst 9300 switches only stack with other Catalyst 9300 models (and 9300L with 9300L).",
    },
  ],
  sources: [
    { title: "Cisco: Catalyst 3650 Series migration options", url: "https://www.cisco.com/site/us/en/products/collateral/switches/catalyst-3650-series-switches/migration-options.html" },
    { title: "Cisco: Catalyst 3650 End-of-Sale and End-of-Life Announcement", url: "https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-3650-series-switches/eos-eol-notice-c51-744426.html" },
  ],
};
