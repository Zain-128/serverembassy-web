import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "cisco-asa-end-of-life-firewall-migration",
  metaTitle: "Cisco ASA End of Life: Firepower, FortiGate or Spares?",
  title: "Cisco ASA 5500-X End of Life: Your Options for Firepower, FortiGate or Spares",
  description:
    "Cisco ASA 5500-X end of life explained: EoL status, moving to Firepower or Secure Firewall, FortiGate alternatives, and running ASA spares safely.",
  excerpt:
    "The Cisco Adaptive Security Appliance is still everywhere, but the 5500-X line has reached end of sale. What end of life means for your firewalls and how to plan the move.",
  datePublished: "2026-11-29",
  topic: "Firewalls",
  primaryKeyword: "Cisco ASA end of life",
  keywords: [
    "Cisco ASA",
    "Cisco Adaptive Security Appliance",
    "ASA 5500-X EoL",
    "Cisco Firepower",
    "Cisco Secure Firewall",
    "FortiGate",
    "refurbished firewall",
    "firewall migration",
  ],
  brands: ["Cisco", "Fortinet", "SonicWall", "Checkpoint", "Juniper"],
  categories: [
    { name: "Firewalls", slug: "firewalls" },
    { name: "Security Appliances", slug: "security-appliances" },
  ],
  image: "/images/categories/firewalls.webp",
  imageAlt: "Rack-mount firewall security appliance",
  body: [
    {
      type: "p",
      text: "The **Cisco ASA (Adaptive Security Appliance)** has been the default edge firewall in thousands of offices and data centers for nearly two decades. The ASA 5500-X family (5506-X, 5508-X, 5516-X, 5525-X, 5545-X and 5555-X) has now reached **end of sale**, and models are moving through their last date of support. Here's what that means and how to plan.",
    },
    { type: "h2", text: "What \"end of life\" actually means" },
    {
      type: "ul",
      items: [
        "**End of sale:** Cisco no longer sells the product new.",
        "**End of software maintenance:** no more bug-fix releases for that platform.",
        "**Last date of support (LDoS):** no more TAC support, security patches or hardware replacement under Cisco contracts.",
      ],
    },
    {
      type: "callout",
      title: "Check your exact model",
      text: "Each ASA model has its own end-of-life bulletin with its own dates. Look up the bulletin for your exact SKU (for example ASA5516-FPWR-K9 or ASA5545-K9) on cisco.com before you set a migration deadline.",
    },
    { type: "h2", text: "Option 1: Move to Cisco Firepower or Secure Firewall" },
    {
      type: "p",
      text: "Cisco's replacements are the **Firepower 1000/2100** and **Secure Firewall 3100/4100** series. Two details make migration easier than many teams expect:",
    },
    {
      type: "ul",
      items: [
        "Firepower 1000 and 2100 hardware can run the **ASA software image**, so you can keep your existing ASA configuration and skills, and move to Firepower Threat Defense (FTD) later.",
        "Cisco's free **Firewall Migration Tool** converts ASA configurations to FTD.",
      ],
    },
    {
      type: "p",
      text: "Larger sites often land on the **Firepower 4100** series (for example FPR4120 or FPR4140), which supports multi-instance and high-throughput inspection.",
    },
    { type: "h2", text: "Option 2: Switch to Fortinet FortiGate" },
    {
      type: "p",
      text: "Many mid-market teams use an ASA refresh to move to **Fortinet FortiGate**, which bundles NGFW, SD-WAN and VPN on one appliance. Note that FortiGate hardware has its own lifecycle too: some E-series models (such as the FortiGate 60E) are scheduled to reach end of support, so check Fortinet's lifecycle page before you buy older units.",
    },
    { type: "h2", text: "Option 3: Keep running ASAs, carefully" },
    {
      type: "p",
      text: "Plenty of ASAs will keep running for years in labs, branch sites behind another security layer, or internal segmentation roles. If you do this:",
    },
    {
      type: "ol",
      items: [
        "Run the last available ASA software release for your model and track new vulnerability advisories.",
        "Keep a **cold spare** (and spare power supply) on site, because Cisco RMA will no longer cover it after LDoS.",
        "Limit internet-facing exposure, especially management interfaces and VPN, and plan a replacement.",
      ],
    },
    { type: "h2", text: "Sizing a replacement" },
    {
      type: "table",
      head: ["If you run", "Common replacement path"],
      rows: [
        ["ASA 5506-X / 5508-X (branch)", "Firepower 1010 / 1120, or FortiGate 40F–60F class"],
        ["ASA 5516-X / 5525-X (small campus)", "Firepower 1140 / 2110, or FortiGate 100F class"],
        ["ASA 5545-X / 5555-X (campus edge)", "Firepower 2130/2140 or Secure Firewall 3100, or FortiGate 200F+ class"],
      ],
    },
    {
      type: "p",
      text: "Throughput with IPS and TLS inspection turned on is the number that matters, not the firewall-only figure on the datasheet.",
    },
    {
      type: "p",
      text: "Browse [firewalls](/shop/firewalls) and [security appliances](/shop/security-appliances), including Cisco ASA, Firepower and FortiGate units, or [ask us for a quote](/contact?subject=Firewall+Quote) on a matched pair for HA.",
    },
  ],
  faqs: [
    {
      question: "Is the Cisco ASA end of life?",
      answer:
        "The ASA 5500-X hardware family has reached end of sale, and individual models are reaching their last date of support on dates set in Cisco's end-of-life bulletins. ASA software continues on newer Firepower and Secure Firewall hardware.",
    },
    {
      question: "Can I run ASA software on Firepower hardware?",
      answer: "Yes. Firepower 1000 and 2100 series (and others) can run the ASA image instead of Firepower Threat Defense, which makes migration easier.",
    },
    {
      question: "Is it safe to buy a refurbished Cisco ASA?",
      answer:
        "For labs, spares or internal roles, yes. For internet-facing production, check the model's last date of support first: once it passes, there are no new security patches.",
    },
  ],
  sources: [
    { title: "Cisco: End-of-Sale and End-of-Life Announcement for the Cisco ASA5506 Series", url: "https://www.cisco.com/c/en/us/products/collateral/security/asa-5500-series-next-generation-firewalls/eos-eol-notice-c51-744797.html" },
    { title: "Cisco: ASA 5500-X End-of-Sale and End-of-Life Announcement", url: "https://www.cisco.com/c/en/us/products/collateral/security/asa-5500-series-next-generation-firewalls/eos-eol-notice-c51-744798.html" },
    { title: "Fortinet community: FortiGate E and F series EOL", url: "https://community.fortinet.com/t5/Support-Forum/Fortigate-E-and-F-series-EOL/m-p/229273" },
  ],
};
