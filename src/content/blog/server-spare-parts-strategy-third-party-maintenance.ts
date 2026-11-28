import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "server-spare-parts-strategy-third-party-maintenance",
  metaTitle: "Server Spare Parts Strategy & Third-Party Maintenance",
  title: "Extend Server and Network Life: A Spare-Parts Strategy and Third-Party Maintenance Guide",
  description:
    "Extend Dell, HPE, Cisco and Juniper hardware life: which spares to stock (PSUs, drives, RAID cards, NICs, optics), how many, and when to use TPM.",
  excerpt:
    "Lead times are long and budgets are tight, so a sensible spares kit plus third-party maintenance can keep proven hardware running for years. What to stock and how much.",
  datePublished: "2026-11-29",
  topic: "IT Lifecycle",
  primaryKeyword: "server spare parts",
  keywords: [
    "third-party maintenance",
    "extend server life",
    "hardware lifecycle management",
    "RAID controller spare",
    "Mellanox ConnectX",
    "Dell PERC",
    "HPE Smart Array",
    "IT asset disposition",
  ],
  brands: ["Dell", "HPE", "Cisco", "Juniper", "Broadcom", "Mellanox", "Intel", "QLogic"],
  categories: [
    { name: "RAID Controllers", slug: "raid-controllers" },
    { name: "Network Interface Cards", slug: "network-interface-cards" },
    { name: "Server Accessories", slug: "server-accessories" },
  ],
  image: "/images/home/news-circuit.png",
  imageAlt: "Close-up of a server circuit board and controllers",
  body: [
    {
      type: "p",
      text: "Refresh cycles are stretching. With memory, drives and new servers costing more and arriving later, many organisations are keeping proven hardware in service for 6 to 8 years instead of 3 to 5. Doing that safely comes down to two things: **the right spare parts on the shelf** and **post-warranty support**, often from third-party maintenance (TPM) providers, a market analysts expect to keep growing.",
    },
    { type: "h2", text: "Which parts fail and which to stock" },
    {
      type: "table",
      head: ["Part", "Why stock it", "Examples"],
      rows: [
        ["Power supplies", "Most common failure; cheap insurance", "Dell PowerEdge PSUs, HPE Flex Slot, Cisco PWR-C1"],
        ["Hard drives / SSDs", "Wear items; rebuild times are long", "OEM Dell/HPE SAS drives, Seagate Exos, Samsung SSDs"],
        ["Memory", "Correctable-error DIMMs should be swapped early", "OEM DDR4/DDR5 RDIMMs"],
        ["Fans", "Hot-swap, fail with age and dust", "Server and switch fan trays"],
        ["RAID controllers / batteries", "A dead cache battery quietly slows writes", "Dell PERC H730P/H740P, HPE Smart Array P408i-a"],
        ["NICs and optics", "Single points of failure on uplinks", "Intel X710, Mellanox ConnectX-4 Lx/5, Broadcom 57414, SFP+/SFP28"],
      ],
    },
    { type: "h2", text: "How many spares?" },
    {
      type: "p",
      text: "A simple rule: for each part number, **spares = number installed × annual failure rate × replacement lead time (in years)**, rounded up, with a minimum of one for anything critical. With 40 identical PSUs, a 2–3% annual failure rate and a 4-week lead time, the formula comes to well under one, so stock one. For drives in large arrays, stock at least one per drive model per site.",
    },
    {
      type: "callout",
      title: "Standardise to shrink the kit",
      text: "Every extra server or switch model multiplies the spares you need. Standardising on a few platforms (for example PowerEdge R650/R750 plus Catalyst 9300) cuts the spares list dramatically.",
    },
    { type: "h2", text: "Example spares kit: 20 servers and 10 switches" },
    {
      type: "table",
      head: ["Installed base", "Suggested on-site spares"],
      rows: [
        ["20× Dell PowerEdge R650 (2 PSUs each)", "2 PSUs, 1 fan, 2 DIMMs, 1 PERC controller"],
        ["160 drives across 20 servers (2 models)", "2–4 drives per model"],
        ["10× Catalyst 9300-48P", "1 complete switch, 1 PWR-C1-1100WAC PSU, 1 fan, 1 uplink module"],
        ["Uplink optics (SFP+ / SFP28)", "2 of each type in use"],
        ["Server NICs (Intel X710 / Mellanox ConnectX)", "1 of each model"],
      ],
    },
    {
      type: "p",
      text: "Label each spare with the part number and the hosts it fits, test it on arrival, and log where it is. An untested spare that turns out to be the wrong revision is no spare at all.",
    },
    { type: "h2", text: "When third-party maintenance makes sense" },
    {
      type: "ul",
      items: [
        "Hardware is **past OEM warranty** or approaching end of service life.",
        "You need **multi-vendor** coverage (Dell, HPE, Cisco, Juniper, NetApp) under one contract.",
        "OEM renewal quotes exceed the value of the hardware.",
        "You still need security patches. TPM covers hardware; firmware and software updates may still need an OEM entitlement, so plan for that.",
      ],
    },
    { type: "h2", text: "Close the loop: buy-back and ITAD" },
    {
      type: "p",
      text: "Decommissioned hardware still has value, and resale offsets part of a refresh. Wipe drives to NIST 800-88 (or destroy them), keep chain-of-custody records, and resell or recycle the rest through an IT asset disposition (ITAD) partner.",
    },
    {
      type: "p",
      text: "We stock spares across [RAID controllers](/shop/raid-controllers), [network interface cards](/shop/network-interface-cards), [power supplies](/shop/power-supplies), [drives](/shop/server-hard-drive) and [server accessories](/shop/server-accessories), and offer [hardware maintenance](/contact?subject=Hardware+Maintenance) and [asset buy-back](/contact?subject=Asset+Buyback). Send us your installed base and we'll propose a spares kit.",
    },
  ],
  faqs: [
    {
      question: "How long can enterprise servers stay in service?",
      answer:
        "Many organisations run servers for 6 to 8 years with good spares and support. The usual limits are OS and hypervisor support, security patching and power efficiency, not the hardware itself.",
    },
    {
      question: "What is third-party maintenance (TPM)?",
      answer:
        "TPM is post-warranty hardware support from an independent provider instead of the OEM. It usually covers multiple brands at lower cost, while firmware entitlements may still come from the OEM.",
    },
    {
      question: "Which server spare parts should I keep on site?",
      answer: "At minimum: power supplies, drives for each model in use, a fan, and a spare NIC or optic for critical uplinks. Add DIMMs and a RAID controller for larger estates.",
    },
  ],
  sources: [
    { title: "CDW: Extend data center value with third-party hardware support", url: "https://www.cdw.com/content/cdw/en/articles/hardware/extend-data-center-value-third-party-hardware-support.html" },
    { title: "ITPro: A rising market for refurbished hardware", url: "https://www.itpro.com/business/can-tech-ever-be-truly-circular-a-rising-market-for-refurbished-hardware-says-it-can" },
    { title: "StorMagic: Hardware lifecycle management", url: "https://stormagic.com/company/blog/hardware-lifecycle-management-extend-it-investment/" },
  ],
};
