import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "server-memory-prices-2026-ddr4-ddr5-guide",
  metaTitle: "Server Memory Prices 2026: DDR4 vs DDR5 RDIMM Guide",
  title: "Server Memory Prices in 2026: A DDR4 and DDR5 RDIMM Buying Guide",
  description:
    "Server memory prices jumped in 2026. How to buy DDR4 and DDR5 ECC RDIMMs for Dell PowerEdge and HPE ProLiant from Samsung, SK Hynix and Micron.",
  excerpt:
    "AI data centers are soaking up DRAM supply and server RAM prices have climbed fast. Here's how to choose, match and source DDR4 and DDR5 RDIMMs for the servers you already run.",
  datePublished: "2026-11-29",
  topic: "Server Memory",
  primaryKeyword: "server memory prices 2026",
  keywords: [
    "DDR5 RDIMM",
    "DDR4 ECC registered memory",
    "server RAM shortage",
    "LRDIMM vs RDIMM",
    "Dell PowerEdge memory",
    "HPE SmartMemory",
    "refurbished server memory",
  ],
  brands: ["Samsung", "SK Hynix", "Micron", "Dell", "HPE", "Lenovo", "Supermicro"],
  categories: [
    { name: "Server Memory", slug: "server-memory" },
    { name: "Memory", slug: "memory" },
    { name: "Server Systems", slug: "server-systems" },
  ],
  image: "/images/categories/server-memory.webp",
  imageAlt: "DDR ECC registered server memory modules (RDIMM)",
  body: [
    {
      type: "p",
      text: "If you have priced a memory upgrade recently, you already know: server RAM costs far more than it did a year ago. Memory makers have shifted capacity toward high-bandwidth memory (HBM) and high-density DDR5 for AI servers, and the knock-on effect has reached the ordinary **DDR4 and DDR5 ECC RDIMMs** that go into everyday Dell PowerEdge, HPE ProLiant, Lenovo ThinkSystem and Supermicro servers.",
    },
    {
      type: "p",
      text: "This guide explains what is driving **server memory prices in 2026**, which modules your servers actually need, and how to buy (new, OEM or [certified refurbished server memory](/shop/server-memory)) without ordering the wrong part.",
    },
    { type: "h2", text: "Why server memory prices rose in 2026" },
    {
      type: "ul",
      items: [
        "**AI demand.** Hyperscalers are buying HBM and large DDR5 RDIMMs for GPU servers. Every wafer used for HBM is a wafer not used for standard DRAM.",
        "**DDR4 wind-down.** The big three DRAM makers (Samsung, SK Hynix and Micron) have been moving production off DDR4, which squeezes supply for the large installed base of DDR4 servers.",
        "**Tighter contract pricing.** Analysts and resellers reported steep quarter-on-quarter increases in DRAM contract prices through late 2025 and 2026, and some warned server memory prices could double.",
      ],
    },
    {
      type: "callout",
      title: "What this means for buyers",
      text: "If a refresh or expansion is planned in the next 6 to 12 months, lock in memory early, buy matched kits in one order, and consider tested refurbished modules for older DDR4 platforms where new stock is getting scarce.",
    },
    { type: "h2", text: "Which memory does your server use?" },
    {
      type: "p",
      text: "Match the module to the platform generation first. Speed, rank and type all matter, and the server will drop to the slowest common speed if you mix.",
    },
    {
      type: "table",
      caption: "Common server generations and their memory",
      head: ["Server generation", "Memory type", "Typical speed"],
      rows: [
        ["Dell PowerEdge 14G (R640, R740, R740xd)", "DDR4 RDIMM / LRDIMM", "2666–2933 MT/s"],
        ["Dell PowerEdge 15G (R650, R750)", "DDR4 RDIMM", "up to 3200 MT/s"],
        ["Dell PowerEdge 16G (R660, R760)", "DDR5 RDIMM", "4800 MT/s and up"],
        ["HPE ProLiant Gen10 (DL360, DL380)", "DDR4 HPE SmartMemory", "2666–2933 MT/s"],
        ["HPE ProLiant Gen10 Plus", "DDR4 HPE SmartMemory", "up to 3200 MT/s"],
        ["HPE ProLiant Gen11", "DDR5 HPE SmartMemory", "4800 MT/s and up"],
      ],
    },
    {
      type: "p",
      text: "Exact supported speeds depend on the CPU installed, so check the processor too. If you are also changing CPUs, read our [Intel Xeon vs AMD EPYC upgrade guide](/blog/intel-xeon-vs-amd-epyc-server-cpu-upgrade-guide).",
    },
    { type: "h2", text: "RDIMM vs LRDIMM vs UDIMM" },
    {
      type: "ul",
      items: [
        "**RDIMM (registered):** the default for servers. A register buffers the command/address lines, so you can run more modules per channel reliably.",
        "**LRDIMM (load-reduced):** buffers the data lines as well, which lets you reach very high capacities (for example 64 GB and 128 GB DDR4 modules). Never mix LRDIMMs and RDIMMs in the same server.",
        "**UDIMM (unbuffered ECC):** used in entry towers and workstations. It will not work in slots built for RDIMMs.",
      ],
    },
    { type: "h2", text: "Five rules for buying server RAM" },
    {
      type: "ol",
      items: [
        "**Use the OEM part number when you have it.** HPE SmartMemory and Dell-qualified modules avoid \"unsupported memory\" warnings in iLO and iDRAC.",
        "**Match capacity, rank and speed per channel.** Mixed ranks or sizes can work, but they often cost you speed or balanced interleaving.",
        "**Populate channels evenly.** One DIMM per channel across all channels usually beats fewer, larger modules for bandwidth.",
        "**Buy the whole kit at once.** Modules from the same manufacturer and batch behave most predictably, especially in 12- and 24-DIMM builds.",
        "**Insist on testing.** Refurbished memory should be stress-tested and come with a warranty. Ask which tests were run.",
      ],
    },
    { type: "h2", text: "New, OEM or refurbished?" },
    {
      type: "p",
      text: "For current DDR5 platforms, new modules from Samsung, SK Hynix or Micron (or the OEM-branded versions of the same chips) are the safest bet. For DDR4 servers such as PowerEdge 14G/15G and ProLiant Gen10, tested **refurbished DDR4 ECC RDIMMs** are often the most cost-effective way to add capacity while new DDR4 supply tightens. Either way, buy from a seller who lists the exact part number, capacity, rank (1Rx4, 2Rx4, 2Rx8) and speed.",
    },
    {
      type: "p",
      text: "Browse [server memory](/shop/server-memory) or search by part number in the [shop](/shop). If you are planning a full rebuild, our guide to [refurbished Dell PowerEdge and HPE ProLiant servers](/blog/refurbished-servers-dell-poweredge-hpe-proliant-2026) covers the rest of the build.",
    },
  ],
  faqs: [
    {
      question: "Why is server memory so expensive in 2026?",
      answer:
        "DRAM makers are prioritising HBM and high-density DDR5 for AI servers while winding down DDR4, so supply for standard server RDIMMs is tight and contract prices have risen sharply.",
    },
    {
      question: "Can I mix DDR4 RDIMM and LRDIMM modules?",
      answer: "No. A server must use either RDIMMs or LRDIMMs, not both. Mixing types will fail POST or be flagged as an unsupported configuration.",
    },
    {
      question: "Is refurbished server memory reliable?",
      answer:
        "Tested refurbished ECC RDIMMs are widely used in production. Buy from a supplier that stress-tests every module, lists the exact part number, and backs it with a warranty.",
    },
    {
      question: "Will DDR5 memory work in a DDR4 server?",
      answer: "No. DDR5 and DDR4 modules are keyed differently and are electrically incompatible. The server platform (CPU and motherboard) decides which generation you can use.",
    },
  ],
  sources: [
    { title: "Network World: Server memory prices could double by 2026 as AI demand strains supply", url: "https://www.networkworld.com/article/4093752/server-memory-prices-could-double-by-2026-as-ai-demand-strains-supply.html" },
    { title: "The Register: DRAM price spike threatens infrastructure budgets", url: "https://www.theregister.com/2026/01/14/dram_infrastructure_costs/" },
    { title: "SHI: The impact of the 2026 memory shortage on data center buyers", url: "https://blog.shi.com/strategic-insights/2026-memory-shortage/" },
  ],
};
