import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "enterprise-hard-drive-shortage-2026",
  metaTitle: "Enterprise Hard Drive Shortage 2026: How to Source HDDs",
  title: "The 2026 Enterprise Hard Drive Shortage: How to Source SAS and SATA Server Drives",
  description:
    "2026 hard drive output is largely sold out. How to source SAS and SATA server drives (Seagate Exos, WD Ultrastar, HGST, Dell, HPE) without long waits.",
  excerpt:
    "Major manufacturers say most of their 2026 hard drive output is already committed to AI data centers. Here's how to keep your servers and arrays stocked with the right SAS and SATA drives.",
  datePublished: "2026-11-29",
  topic: "Server Hard Drives",
  primaryKeyword: "enterprise hard drive shortage",
  keywords: [
    "server hard drives",
    "SAS hard drive",
    "SATA enterprise HDD",
    "Seagate Exos",
    "WD Ultrastar",
    "HGST hard drive",
    "refurbished server hard drives",
    "hard drive lead times",
  ],
  brands: ["Seagate", "Western Digital", "HGST", "Toshiba", "Dell", "HPE", "IBM"],
  categories: [
    { name: "Server Hard Drives", slug: "server-hard-drive" },
    { name: "Hard Drives", slug: "hard-drives" },
    { name: "SSD & HDD Accessories", slug: "ssd-hdd-accessories" },
  ],
  image: "/images/categories/server-hard-drive.webp",
  imageAlt: "Enterprise SAS server hard drive",
  body: [
    {
      type: "p",
      text: "Hard drives were supposed to be the cheap, boring tier of the data center. In 2026 they became scarce. Western Digital and Seagate both said early in the year that most of their 2026 production was already committed, largely to hyperscalers building AI and cloud storage, and industry trackers reported the sharpest HDD price increases in years.",
    },
    {
      type: "p",
      text: "If you run Dell PowerEdge, HPE ProLiant or IBM servers, NetApp or Dell EMC arrays, or any storage that needs **enterprise SAS and SATA hard drives**, this guide covers how to keep spares on the shelf and what to check before you buy.",
    },
    { type: "h2", text: "What's behind the hard drive shortage" },
    {
      type: "ul",
      items: [
        "**AI and cloud storage build-outs** are absorbing high-capacity nearline drives (20 TB and up) in huge volumes.",
        "**Long lead times** for the largest capacities, which some analysts measured in months.",
        "**Knock-on demand for flash:** hyperscalers switching some tiers to QLC SSDs has tightened SSD supply as well.",
      ],
    },
    {
      type: "callout",
      title: "Practical takeaway",
      text: "Keep at least one cold spare per drive model in every array, and buy replacements before a RAID set is degraded. Certified refurbished and new-old-stock enterprise drives are often available when new factory stock is not.",
    },
    { type: "h2", text: "SAS vs SATA vs NL-SAS: what to buy" },
    {
      type: "table",
      head: ["Interface", "Typical use", "Notes"],
      rows: [
        ["SAS 10K / 15K RPM (2.5\")", "Boot drives, databases, legacy performance tiers", "Dual-port, 12Gb/s on current servers; being replaced by SSDs but still widely used"],
        ["NL-SAS 7.2K (3.5\")", "Capacity tiers in SAN/NAS and backup", "SAS interface on nearline media; dual-port for HA controllers"],
        ["SATA 7.2K (3.5\" / 2.5\")", "Cost-effective capacity, single-controller servers", "Single-port; fine for most standalone servers and NAS"],
      ],
    },
    {
      type: "p",
      text: "Performance-sensitive workloads are increasingly moving to flash. If you're weighing that, see [SAS vs SATA vs NVMe SSDs for servers](/blog/sas-vs-sata-vs-nvme-server-ssd-guide).",
    },
    { type: "h2", text: "Seven checks before you buy a server hard drive" },
    {
      type: "ol",
      items: [
        "**Exact OEM part number.** Dell, HPE and IBM drives carry OEM firmware. Arrays from NetApp and Dell EMC often reject drives without it.",
        "**Form factor and caddy.** 2.5\" SFF vs 3.5\" LFF, and the correct tray or carrier for your server generation. HPE, for example, uses different carriers across ProLiant generations.",
        "**Sector format.** 512n, 512e or 4Kn. Some RAID controllers and older operating systems don't support 4Kn.",
        "**Interface speed.** 6Gb/s and 12Gb/s SAS drives work on either controller, but run at the lower speed.",
        "**SED / FIPS.** Self-encrypting drives need key management. Don't mix them into a non-SED array without planning.",
        "**Health data on refurbished drives.** Ask for SMART status, power-on hours and a full surface test.",
        "**Data sanitisation.** Used drives should be wiped to NIST 800-88 or equivalent.",
      ],
    },
    { type: "h2", text: "Brands we see most often" },
    {
      type: "ul",
      items: [
        "**Seagate Exos** and legacy Seagate Enterprise Performance (10K/15K) drives.",
        "**WD Ultrastar** (including drives sold under the former **HGST** brand).",
        "**Toshiba** enterprise capacity and performance drives.",
        "OEM-branded **Dell**, **HPE** and **IBM** drives, usually the same mechanisms with OEM firmware and labels.",
      ],
    },
    {
      type: "p",
      text: "Shop [server hard drives](/shop/server-hard-drive), browse all [enterprise hard drives](/shop/hard-drives), or find trays in [SSD & HDD accessories](/shop/ssd-hdd-accessories). If you're stocking spares for a whole estate, read our [spare-parts strategy guide](/blog/server-spare-parts-strategy-third-party-maintenance).",
    },
  ],
  faqs: [
    {
      question: "Why are enterprise hard drives hard to find in 2026?",
      answer:
        "Seagate and Western Digital have said most 2026 production is committed to large cloud and AI customers, so channel supply is tight and lead times for high-capacity drives are long.",
    },
    {
      question: "Can I use a SATA drive in a SAS server?",
      answer:
        "Usually yes. SAS backplanes and controllers accept SATA drives, but SATA drives are single-port and slower. A SAS drive will not work on a SATA-only controller.",
    },
    {
      question: "Do I need Dell or HPE branded hard drives?",
      answer:
        "For servers it's strongly recommended: OEM firmware avoids warning lights, fan ramp-ups and support issues. For storage arrays such as NetApp and Dell EMC, OEM drives are usually required.",
    },
    {
      question: "Are refurbished enterprise hard drives safe to use?",
      answer:
        "Yes, if they are tested (SMART, power-on hours, full surface scan), securely wiped and sold with a warranty. Keep the usual RAID protection and spares as you would with new drives.",
    },
  ],
  sources: [
    { title: "The Register: Hard drives already sold out for this year, AI to blame", url: "https://www.theregister.com/2026/02/20/ai_blamed_again_as_hard_drives_sell_out/" },
    { title: "heise: WD and Seagate confirm hard drives for 2026 sold out", url: "https://heise.de/-11178917" },
    { title: "Tom's Hardware: HDD prices spike as AI infrastructure demand grows", url: "https://www.tomshardware.com/pc-components/hdds/hdd-prices-spike-as-ai-infrastructure-and-chinas-pc-push-collide-hard-drives-record-biggest-price-increase-in-eight-quarters-suppliers-warn-pressure-will-continue" },
  ],
};
