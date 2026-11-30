import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "intel-xeon-vs-amd-epyc-server-cpu-upgrade-guide",
  metaTitle: "Intel Xeon vs AMD EPYC: Server CPU Upgrade Guide 2026",
  title: "Intel Xeon vs AMD EPYC: A Practical Server CPU Upgrade Guide",
  description:
    "Intel Xeon vs AMD EPYC for server upgrades: generations, sockets, memory channels, per-core licensing and drop-in CPU upgrades for Dell and HPE.",
  excerpt:
    "A CPU swap can add years to a server. Which Xeon or EPYC generations fit your Dell PowerEdge or HPE ProLiant, and when a drop-in upgrade beats buying new.",
  datePublished: "2026-11-29",
  topic: "Processors",
  primaryKeyword: "Intel Xeon vs AMD EPYC",
  keywords: [
    "server CPU upgrade",
    "Xeon Scalable",
    "Cascade Lake upgrade",
    "AMD EPYC Milan",
    "EPYC vendor lock",
    "per-core licensing",
    "server processors",
  ],
  brands: ["Intel", "AMD", "Dell", "HPE", "Lenovo", "Supermicro"],
  categories: [
    { name: "Processors", slug: "processors" },
    { name: "CPUs & Processors", slug: "cpus-processors" },
    { name: "Server Motherboards", slug: "server-motherboards" },
  ],
  image: "/images/home/news-motherboard.png",
  imageAlt: "Server motherboard with CPU sockets and components",
  body: [
    {
      type: "p",
      text: "Swapping processors is one of the cheapest ways to get more out of an existing server, and with new-server prices up, many teams are doing exactly that. Here's how **Intel Xeon** and **AMD EPYC** generations line up, and which upgrades actually drop in.",
    },
    { type: "h2", text: "The generations that matter" },
    {
      type: "table",
      head: ["Family", "Generation", "Socket", "Memory"],
      rows: [
        ["Intel Xeon Scalable", "1st gen (Skylake), 2nd gen (Cascade Lake)", "LGA3647", "6-channel DDR4"],
        ["Intel Xeon Scalable", "3rd gen (Ice Lake)", "LGA4189", "8-channel DDR4-3200"],
        ["Intel Xeon Scalable", "4th/5th gen (Sapphire / Emerald Rapids)", "LGA4677", "8-channel DDR5"],
        ["AMD EPYC", "7002 (Rome), 7003 (Milan)", "SP3", "8-channel DDR4-3200"],
        ["AMD EPYC", "9004 (Genoa), 9005 (Turin)", "SP5", "12-channel DDR5"],
      ],
    },
    { type: "h2", text: "Drop-in upgrades that work" },
    {
      type: "ul",
      items: [
        "**Skylake → Cascade Lake** (Dell 14G, HPE Gen10): same socket, so after a BIOS update you get more cores per dollar, higher clocks and DDR4-2933 support.",
        "**EPYC Rome → Milan** (many SP3 platforms): usually supported with a BIOS update; check your server's support list.",
        "**Within a generation:** moving from an entry Silver/Bronze part to a Gold part is often the best value, but check the server's thermal (TDP) limits and heatsink type.",
      ],
    },
    {
      type: "callout",
      title: "Watch for AMD vendor locking",
      text: "Some EPYC processors are fused to a specific OEM (such as Dell or Lenovo) through AMD Platform Secure Boot and won't run in another vendor's server. Ask whether a used EPYC is unlocked or locked to your server brand.",
    },
    { type: "h2", text: "Xeon or EPYC: which should you choose?" },
    {
      type: "ul",
      items: [
        "**EPYC** usually wins on cores, memory channels and PCIe lanes per socket, which is great for dense virtualisation, storage and GPU hosts.",
        "**Xeon** wins on platform familiarity, a broad OEM ecosystem and some accelerator features (AMX, QAT) on newer generations.",
        "**Licensing:** with per-core licensing (VMware, Windows Server, many databases), a high-frequency 16-core CPU can be cheaper to run than a 64-core one.",
      ],
    },
    { type: "h2", text: "Example upgrade paths for popular servers" },
    {
      type: "table",
      head: ["Server", "Often shipped with", "Popular upgrade", "What you gain"],
      rows: [
        ["Dell PowerEdge R640 / R740", "Xeon Silver 4110 / 4114 (Skylake)", "Xeon Gold 6230 / 6248 (Cascade Lake)", "More cores, higher clocks, DDR4-2933"],
        ["HPE ProLiant DL380 Gen10", "Xeon Silver 4110 / 4210", "Xeon Gold 6242 / 6248R", "More cores, larger cache"],
        ["Dell PowerEdge R7525 / HPE DL385 Gen10 Plus", "EPYC 7302 / 7402 (Rome)", "EPYC 7443 / 7543 (Milan)", "Higher IPC, same socket"],
        ["Dell R650 / HPE DL360 Gen10 Plus", "Xeon Silver 4314 (Ice Lake)", "Xeon Gold 6338 / 6354", "More cores or higher frequency"],
      ],
    },
    {
      type: "p",
      text: "Higher-TDP Gold and Platinum parts may need a performance heatsink and high-performance fans, and some 2U chassis limit TDP when GPUs or rear drive cages are fitted. Check the server's technical guide before ordering.",
    },
    { type: "h2", text: "Upgrade checklist" },
    {
      type: "ol",
      items: [
        "Update BIOS/UEFI **before** installing the new CPUs.",
        "Install matched pairs (same model and stepping) in dual-socket servers.",
        "Check heatsink and fan requirements for higher-TDP parts.",
        "Re-balance memory: more channels need more DIMMs for full bandwidth. See our [server memory guide](/blog/server-memory-prices-2026-ddr4-ddr5-guide).",
        "Re-check your license counts after adding cores.",
      ],
    },
    {
      type: "p",
      text: "Shop [server processors](/shop/processors) and [server motherboards](/shop/server-motherboards), or send us your server model and we'll list the CPUs it supports.",
    },
  ],
  faqs: [
    {
      question: "Can I upgrade a Dell R740 to 2nd-gen Xeon Scalable?",
      answer: "Yes. The PowerEdge R740 supports Cascade Lake (2nd gen) Xeon Scalable processors after a BIOS update.",
    },
    {
      question: "Are used AMD EPYC CPUs locked to a vendor?",
      answer: "Some are. EPYC processors that have run in a server with Platform Secure Boot enabled may be locked to that OEM. Confirm before buying.",
    },
    {
      question: "Is AMD EPYC better than Intel Xeon for virtualisation?",
      answer:
        "EPYC often offers more cores and memory bandwidth per socket, but with per-core licensing, total cost depends on core count. Size for the workload first.",
    },
  ],
  sources: [],
};
