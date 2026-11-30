import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "sfp-vs-qsfp-transceiver-guide",
  metaTitle: "SFP vs SFP+ vs QSFP28: Optical Transceiver Guide",
  title: "SFP vs SFP+ vs SFP28 vs QSFP28: A Practical Guide to Optical Transceivers",
  description:
    "SFP, SFP+, SFP28 and QSFP28 transceivers explained: speeds, SR vs LR reach, DAC vs AOC, and Cisco, Juniper, Arista and Finisar compatibility.",
  excerpt:
    "1G, 10G, 25G, 40G or 100G? Short reach or long reach? Here's how to pick the right optic or DAC cable for your Cisco, Juniper or Arista switches, first time.",
  datePublished: "2026-11-29",
  topic: "Transceivers",
  primaryKeyword: "SFP vs QSFP transceiver",
  keywords: [
    "optical transceiver",
    "SFP+ module",
    "QSFP28 100G",
    "SFP-10G-SR",
    "10GBASE-SR vs LR",
    "DAC vs AOC",
    "Cisco compatible transceivers",
    "400G QSFP-DD",
  ],
  brands: ["Cisco", "Juniper", "Arista", "Finisar", "HPE", "Mellanox"],
  categories: [
    { name: "Transceivers", slug: "transceiver" },
    { name: "Network Switches", slug: "network-switches" },
    { name: "Network Interface Cards", slug: "network-interface-cards" },
  ],
  image: "/images/categories/transceiver.webp",
  imageAlt: "SFP and QSFP optical transceiver modules",
  body: [
    {
      type: "p",
      text: "Optics are the small parts that hold the network together, and the AI build-out has made them some of the most in-demand components in the data center (TrendForce expects the AI optical transceiver market alone to reach about US$26 billion in 2026). Most enterprise networks still run on 1G, 10G, 25G and 100G optics, though. Here's how to choose the right one.",
    },
    { type: "h2", text: "Form factors and speeds" },
    {
      type: "table",
      head: ["Form factor", "Speed", "Common Cisco part examples", "Typical use"],
      rows: [
        ["SFP", "1 Gb/s", "GLC-SX-MMD, GLC-LH-SMD, GLC-TE", "Access uplinks, management"],
        ["SFP+", "10 Gb/s", "SFP-10G-SR, SFP-10G-LR", "Server and access uplinks"],
        ["SFP28", "25 Gb/s", "SFP-25G-SR-S", "Modern server connections"],
        ["QSFP+", "40 Gb/s", "QSFP-40G-SR4", "Older spine/leaf and stacking"],
        ["QSFP28", "100 Gb/s", "QSFP-100G-SR4-S, QSFP-100G-LR4-S", "Spine/leaf, core, storage"],
        ["QSFP-DD / OSFP", "400G–800G", "—", "AI and hyperscale fabrics"],
      ],
    },
    {
      type: "p",
      text: "SFP+ ports usually accept 1G SFPs, and SFP28 ports usually accept SFP+ (the port runs at the module's speed). QSFP ports can often be broken out into four lower-speed links with breakout cables. Check your switch's documentation.",
    },
    { type: "h2", text: "Reach: SR, LR, ER and ZR" },
    {
      type: "ul",
      items: [
        "**SR (short reach):** multimode fiber (OM3/OM4), typically up to a few hundred meters at 10G and about 100 m at 100G-SR4 on OM4. Best for in-row and in-room links.",
        "**LR (long reach):** single-mode fiber, about 10 km. Use it between buildings or floors.",
        "**ER / ZR:** single-mode, roughly 40 km and 80 km, for campus and metro links.",
        "**Copper (BASE-T):** 1G/10G RJ45 modules are handy but run hot. Watch the per-port power budget.",
      ],
    },
    {
      type: "callout",
      title: "Match both ends",
      text: "Both ends of a link need the same standard (for example 10GBASE-SR to 10GBASE-SR) and the right fiber type and connector (LC duplex for most SR/LR, MPO/MTP for SR4).",
    },
    { type: "h2", text: "DAC vs AOC vs optics" },
    {
      type: "ul",
      items: [
        "**DAC (direct attach copper):** the cheapest, lowest-power choice for runs up to about 3–5 m inside a rack (server to top-of-rack switch).",
        "**AOC (active optical cable):** fiber with optics fixed on both ends, for runs of roughly 5–30 m.",
        "**Pluggable optics plus fiber:** the most flexible choice for structured cabling and longer runs.",
      ],
    },
    { type: "h2", text: "OEM vs compatible transceivers" },
    {
      type: "p",
      text: "Cisco, Juniper, Arista and HPE switches read the coding in each module's EEPROM. Genuine OEM optics (and OEM-coded optics from makers like **Finisar**) work without warnings. Third-party \"compatible\" optics can save money, but some platforms log warnings or disable unrecognised modules by default. Coding must match the host platform, and your support contract may limit what you can use. For NICs, **Mellanox / NVIDIA ConnectX** and Intel adapters have their own compatibility lists. See [network interface cards](/shop/network-interface-cards).",
    },
    {
      type: "p",
      text: "Shop [transceivers and DACs](/shop/transceiver) or send us your switch model and link distances for a matched bill of materials. Planning a switch refresh too? Read [replacing Catalyst 2960-X and 3850 with Catalyst 9300](/blog/cisco-catalyst-9300-replace-2960x-3850).",
    },
  ],
  faqs: [
    {
      question: "What is the difference between SFP and SFP+?",
      answer: "They are the same size, but SFP runs at 1 Gb/s and SFP+ at 10 Gb/s. Most SFP+ ports also accept 1G SFP modules.",
    },
    {
      question: "Can I use a 10GBASE-LR optic on multimode fiber?",
      answer: "No. LR optics are designed for single-mode fiber. Use SR optics on multimode (OM3/OM4) fiber.",
    },
    {
      question: "Do third-party transceivers work in Cisco switches?",
      answer:
        "Properly coded compatible optics usually work, but some platforms warn about or block unsupported modules, and support policies vary. Genuine Cisco or OEM-coded optics avoid the issue.",
    },
  ],
  sources: [
    { title: "TrendForce via Compound Semiconductor: AI optical transceiver market to reach $26b in 2026", url: "https://compoundsemiconductor.net/article/124045/AI_optical_transceiver_market_to_reach_26b_in_2026" },
    { title: "Fierce Network: Optical vendors predict high demand for 400G and 800G in 2026", url: "https://www.fierce-network.com/broadband/optical-transmission-vendors-predict-high-demand-400g-800g-2026" },
  ],
};
