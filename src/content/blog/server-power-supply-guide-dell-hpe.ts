import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "server-power-supply-guide-dell-hpe",
  metaTitle: "Hot-Swap Server Power Supplies: Dell & HPE PSU Guide",
  title: "Hot-Swap Server Power Supplies: How to Choose Dell PowerEdge and HPE ProLiant PSUs",
  description:
    "Choose hot-swap server power supplies for Dell PowerEdge, HPE ProLiant Flex Slot, Supermicro and Cisco: wattage, Platinum vs Titanium, redundancy.",
  excerpt:
    "A failed power supply is the most common hardware alert in any server room. Here's how to match wattage, efficiency and part numbers so a replacement PSU just works.",
  datePublished: "2026-11-29",
  topic: "Power Supplies",
  primaryKeyword: "server power supply",
  keywords: [
    "hot swap power supply",
    "redundant PSU",
    "Dell PowerEdge power supply",
    "HPE Flex Slot power supply",
    "80 PLUS Platinum vs Titanium",
    "Cisco switch power supply",
    "rack PDU",
    "UPS for servers",
  ],
  brands: ["Dell", "HPE", "Supermicro", "Cisco", "Delta", "APC", "Eaton"],
  categories: [
    { name: "Power Supplies", slug: "power-supplies" },
    { name: "UPS", slug: "ups" },
    { name: "Power Distribution Units (PDU)", slug: "power-distribution-unit-pdu" },
  ],
  image: "/images/categories/power-supplies.webp",
  imageAlt: "Hot-swap redundant server power supply unit",
  body: [
    {
      type: "p",
      text: "Power supplies and fans are the parts that fail most often in servers and switches, which is why almost every enterprise box has **redundant, hot-swap PSUs**. Ordering the replacement still trips people up, though: the wrong wattage, efficiency tier or connector will throw a mismatch alert or simply not fit. This guide covers Dell PowerEdge, HPE ProLiant, Supermicro and Cisco switch power supplies.",
    },
    { type: "h2", text: "Rule 1: match what's already installed" },
    {
      type: "p",
      text: "Servers expect both PSUs to be the **same wattage and efficiency tier**. Dell iDRAC and HPE iLO flag mismatched units, and in some redundancy modes the server will limit power or disable a unit. When replacing one PSU, read the label on the good one and match it exactly.",
    },
    { type: "h2", text: "Dell PowerEdge power supplies" },
    {
      type: "ul",
      items: [
        "14G, 15G and 16G rack servers (R640, R740, R650, R750, R660, R760) use hot-swap PSUs in ratings such as 495 W, 750 W, 1100 W and 1400 W.",
        "Most come in **80 PLUS Platinum**; some ratings also come in **Titanium** or mixed-mode (AC/HVDC) versions, and these should not be mixed with Platinum units.",
        "Check the connector: high-wattage units may need C19/C20 cords and 200–240 V (high-line) input to deliver full power.",
      ],
    },
    { type: "h2", text: "HPE ProLiant Flex Slot power supplies" },
    {
      type: "ul",
      items: [
        "ProLiant Gen9, Gen10 and Gen10 Plus use **Flex Slot** PSUs: for example 500 W, 800 W (such as HPE 865414-B21, 800 W Flex Slot Platinum) and 1600 W.",
        "Gen11 and newer platforms use updated PSU families. Confirm the server generation before ordering.",
        "Low-halogen, Titanium and -48 V DC variants exist. Match the variant as well as the wattage.",
      ],
    },
    { type: "h2", text: "Supermicro and Cisco" },
    {
      type: "p",
      text: "Supermicro uses chassis-specific redundant modules (often made by Delta or other OEM supply makers), so search by the chassis model. Cisco Catalyst 9300 and 3850 switches use the PWR-C1 family (for example PWR-C1-715WAC or PWR-C1-1100WAC), and your PoE budget decides the size. See our [Catalyst 9300 guide](/blog/cisco-catalyst-9300-replace-2960x-3850).",
    },
    {
      type: "table",
      caption: "80 PLUS efficiency tiers (highest last)",
      head: ["Tier", "What it means for you"],
      rows: [
        ["Gold", "Common on older and entry servers"],
        ["Platinum", "Standard for most current enterprise servers"],
        ["Titanium", "Highest efficiency, lowest heat; worth it in dense or always-on racks"],
      ],
    },
    { type: "h2", text: "Redundancy and the rest of the power chain" },
    {
      type: "ol",
      items: [
        "Feed each PSU from a **different PDU** (A and B feeds) so one circuit or PDU failure doesn't take the server down.",
        "Use metered or switched [rack PDUs](/shop/power-distribution-unit-pdu) to see real load before adding servers.",
        "Put both feeds behind a [UPS](/shop/ups) (APC, Eaton or Tripp Lite) sized for runtime plus generator transfer.",
        "Keep at least one spare PSU per server model on site. It's the cheapest insurance in the rack.",
      ],
    },
    {
      type: "p",
      text: "Shop [server and switch power supplies](/shop/power-supplies), or send us the part number from the label and we'll confirm the exact match.",
    },
  ],
  faqs: [
    {
      question: "Can I mix 750 W and 1100 W power supplies in a Dell PowerEdge server?",
      answer: "No. Dell requires matching wattage and efficiency tiers. iDRAC will report a mismatch, and redundancy can be lost.",
    },
    {
      question: "Are HPE Flex Slot power supplies interchangeable between Gen9 and Gen10?",
      answer:
        "Many Flex Slot units are supported across Gen9, Gen10 and Gen10 Plus ProLiant servers, but always check the server's QuickSpecs for the exact part number.",
    },
    {
      question: "Do I need 220 V for a 1100 W or 1400 W server PSU?",
      answer: "Often yes. Many high-wattage PSUs are de-rated on 100–120 V input and only deliver full output at 200–240 V.",
    },
  ],
  sources: [],
};
