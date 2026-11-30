/**
 * Keyword map for category pages and site-wide metadata.
 *
 * Categories in the API mostly have no description, so every category page
 * used to get the same generic meta description ("Shop X — new, used &
 * certified refurbished..."). This map gives the highest-value categories a
 * hand-written <title>, meta description and keyword set built around the
 * brands and part families people actually search for. Any category not in
 * the map falls back to categoryFallbackMeta(), which still names the
 * featured brands.
 *
 * Rules of thumb used here:
 * - title  <= ~60 chars incl. the " | Power Line Devices" template suffix is
 *   not possible for every entry, so titles front-load the money keyword.
 * - description 140-160 chars, primary keyword first, 3-5 brands, a buying
 *   trigger (in stock, ships same day, warranty).
 */

export const FEATURED_BRANDS = ["Cisco", "Dell", "HPE", "IBM", "Juniper", "Supermicro"] as const;

/** Site-wide keywords (root layout). Brand + "refurbished/used/new" + category intent. */
export const SITE_KEYWORDS = [
  "enterprise IT hardware",
  "refurbished servers",
  "used networking equipment",
  "certified refurbished IT hardware",
  "server parts",
  "server memory",
  "enterprise hard drives",
  "network switches",
  "optical transceivers",
  "firewalls",
  "server power supplies",
  "Cisco",
  "Dell PowerEdge",
  "HPE ProLiant",
  "Juniper",
  "Supermicro",
  "IBM",
  "Arista",
  "Fortinet",
  "Seagate",
  "Western Digital",
  "Samsung",
  "SK Hynix",
  "Micron",
];

export type CategorySeo = {
  title: string;
  description: string;
  keywords: string[];
  /** Short intro shown under the H1 when the API category has no description. */
  intro: string;
};

export const CATEGORY_SEO: Record<string, CategorySeo> = {
  "server-memory": {
    title: "Server Memory: DDR4 & DDR5 ECC RDIMM RAM",
    description:
      "Buy DDR4 & DDR5 ECC registered server memory from Samsung, SK Hynix, Micron, HPE & Dell. RDIMM, LRDIMM & OEM-qualified RAM, tested and ready to ship.",
    keywords: [
      "server memory",
      "server RAM",
      "DDR5 RDIMM",
      "DDR4 ECC registered memory",
      "LRDIMM",
      "HPE SmartMemory",
      "Dell server memory",
      "Samsung server memory",
      "SK Hynix RDIMM",
      "Micron server RAM",
      "refurbished server memory",
    ],
    intro:
      "DDR4 and DDR5 ECC registered memory (RDIMM / LRDIMM) for Dell PowerEdge, HPE ProLiant, Lenovo ThinkSystem and Supermicro servers. Samsung, SK Hynix and Micron modules, OEM part numbers matched and tested.",
  },
  "server-hard-drive": {
    title: "Server Hard Drives: SAS & SATA Enterprise HDDs",
    description:
      "Enterprise SAS & SATA server hard drives from Seagate Exos, WD Ultrastar, HGST, Toshiba, Dell & HPE. 10K/15K RPM and high-capacity drives with trays, in stock.",
    keywords: [
      "server hard drives",
      "enterprise hard drives",
      "SAS hard drive",
      "SATA enterprise HDD",
      "Seagate Exos",
      "WD Ultrastar",
      "HGST hard drive",
      "Dell server hard drive",
      "HPE server hard drive",
      "10K SAS drive",
      "refurbished server hard drives",
    ],
    intro:
      "SAS and SATA enterprise hard drives for servers and storage arrays: Seagate Exos, WD Ultrastar / HGST, Toshiba, plus Dell and HPE OEM drives with matching caddies.",
  },
  "hard-drives": {
    title: "Enterprise Hard Drives: SAS, SATA & NL-SAS HDDs",
    description:
      "Shop enterprise hard drives: SAS, SATA and NL-SAS HDDs from Seagate, Western Digital, HGST, Toshiba, Dell, HPE & IBM. New and certified refurbished, ships fast.",
    keywords: ["enterprise hard drives", "SAS HDD", "NL-SAS", "Seagate", "Western Digital", "HGST", "Toshiba", "IBM hard drive"],
    intro:
      "Enterprise HDDs for servers, SAN and NAS: SAS, NL-SAS and SATA from Seagate, Western Digital, HGST, Toshiba and OEM-branded Dell, HPE and IBM drives.",
  },
  "storage-devices": {
    title: "Enterprise Storage Devices: HDD, SSD & Arrays",
    description:
      "Enterprise storage: server hard drives, SSDs, tape and arrays from Seagate, WD, Samsung, NetApp, Dell EMC & HPE. New and certified refurbished, in stock.",
    keywords: ["enterprise storage", "server storage", "SAN", "NAS", "NetApp", "Dell EMC", "HPE storage"],
    intro: "Server hard drives, SSDs, tape and storage hardware from the major enterprise brands.",
  },
  "solid-state-drives": {
    title: "Enterprise SSDs: NVMe, SAS & SATA Server SSDs",
    description:
      "Enterprise NVMe, SAS & SATA SSDs from Samsung, Micron, Intel, Kioxia, Seagate, Dell & HPE. U.2, M.2 and 2.5\" server SSDs, tested with warranty, ships fast.",
    keywords: [
      "enterprise SSD",
      "server SSD",
      "NVMe SSD",
      "U.2 SSD",
      "SAS SSD",
      "Samsung PM SSD",
      "Micron enterprise SSD",
      "Intel data center SSD",
      "Kioxia SSD",
    ],
    intro: "NVMe (U.2/M.2), SAS and SATA solid state drives for servers and arrays from Samsung, Micron, Intel, Kioxia and OEM Dell / HPE.",
  },
  "network-switches": {
    title: "Network Switches: Cisco Catalyst, Nexus, Juniper & Arista",
    description:
      "Buy new & refurbished network switches: Cisco Catalyst 9300/2960-X, Nexus, Juniper EX, Arista, Aruba & Dell. PoE, 10G/25G/100G, tested, ships same day.",
    keywords: [
      "network switches",
      "Cisco Catalyst switch",
      "Catalyst 9300",
      "Cisco Nexus",
      "Juniper EX switch",
      "Arista switch",
      "Aruba switch",
      "PoE switch",
      "10G switch",
      "refurbished Cisco switches",
      "used network switches",
    ],
    intro:
      "Access, distribution and data center switches: Cisco Catalyst and Nexus, Juniper EX/QFX, Arista, Aruba, Dell and HPE. PoE+, 10G, 25G and 100G uplinks.",
  },
  transceiver: {
    title: "Optical Transceivers: SFP, SFP+, QSFP28 & DAC",
    description:
      "Optical transceivers and DACs: SFP, SFP+, SFP28, QSFP+ and QSFP28 modules from Cisco, Juniper, Arista, Finisar, HPE & Mellanox. 1G to 100G, tested, in stock.",
    keywords: [
      "optical transceivers",
      "SFP transceiver",
      "SFP+ module",
      "QSFP28",
      "100G transceiver",
      "Cisco SFP",
      "SFP-10G-SR",
      "Finisar transceiver",
      "Juniper optics",
      "DAC cable",
    ],
    intro: "1G to 100G optics and direct-attach cables: SFP, SFP+, SFP28, QSFP+ and QSFP28 from Cisco, Juniper, Arista, Finisar, HPE and Mellanox.",
  },
  firewalls: {
    title: "Firewalls: Cisco ASA, Firepower & Fortinet FortiGate",
    description:
      "Shop firewalls and security appliances: Cisco ASA 5500-X, Firepower, Fortinet FortiGate, SonicWall, Check Point & Juniper SRX. New and refurbished, ships fast.",
    keywords: [
      "firewalls",
      "Cisco ASA",
      "Cisco Firepower",
      "Fortinet FortiGate",
      "SonicWall",
      "Check Point firewall",
      "next-generation firewall",
      "refurbished firewall",
      "security appliance",
    ],
    intro: "Next-generation firewalls and security appliances: Cisco ASA and Firepower, Fortinet FortiGate, SonicWall and Check Point.",
  },
  "security-appliances": {
    title: "Security Appliances: Cisco, Fortinet, SonicWall",
    description:
      "Network security appliances from Cisco, Fortinet, SonicWall, Check Point & Juniper SRX. UTM, VPN and NGFW hardware, new and certified refurbished, in stock.",
    keywords: ["security appliances", "UTM appliance", "VPN appliance", "Juniper SRX", "SonicWall", "Fortinet"],
    intro: "UTM, VPN and next-generation security appliances from the major network security brands.",
  },
  "power-supplies": {
    title: "Server Power Supplies: Dell, HPE & Supermicro PSUs",
    description:
      "Hot-swap server power supplies for Dell PowerEdge, HPE ProLiant, Supermicro, Cisco & IBM. 80 PLUS Platinum & Titanium redundant PSUs, tested and ready to ship.",
    keywords: [
      "server power supply",
      "hot swap power supply",
      "redundant PSU",
      "Dell PowerEdge power supply",
      "HPE Flex Slot power supply",
      "Supermicro power supply",
      "Cisco switch power supply",
      "80 PLUS Platinum PSU",
    ],
    intro: "Hot-swap and redundant power supplies for Dell PowerEdge, HPE ProLiant, Supermicro, IBM and Cisco switches and routers.",
  },
  routers: {
    title: "Enterprise Routers: Cisco ISR, ASR & Juniper MX",
    description:
      "Enterprise and WAN routers from Cisco (ISR 4000, ASR), Juniper MX & SRX, HPE and Ubiquiti. New and certified refurbished routers and modules, ships fast.",
    keywords: ["enterprise router", "Cisco ISR 4000", "Cisco ASR", "Juniper MX", "WAN router", "refurbished Cisco router"],
    intro: "Branch, WAN and edge routers plus modules from Cisco, Juniper and other enterprise brands.",
  },
  "server-systems": {
    title: "Refurbished Servers: Dell PowerEdge, HPE ProLiant",
    description:
      "Refurbished and new servers: Dell PowerEdge R640/R740/R750, HPE ProLiant DL360/DL380, Supermicro, Lenovo & IBM. Configured to order, tested, warranty included.",
    keywords: [
      "refurbished servers",
      "Dell PowerEdge",
      "PowerEdge R740",
      "HPE ProLiant DL380",
      "Supermicro server",
      "Lenovo ThinkSystem",
      "rack server",
      "used servers",
    ],
    intro: "Rack and tower servers from Dell PowerEdge, HPE ProLiant, Supermicro, Lenovo and IBM, configured to order.",
  },
  processors: {
    title: "Server Processors: Intel Xeon & AMD EPYC CPUs",
    description:
      "Intel Xeon Scalable and AMD EPYC server processors, plus desktop Core and Ryzen CPUs. Tray and boxed, matched pairs available, tested and in stock.",
    keywords: ["server processor", "Intel Xeon", "Xeon Scalable", "AMD EPYC", "server CPU", "CPU upgrade"],
    intro: "Intel Xeon and AMD EPYC server CPUs, tray and boxed, with matched pairs for dual-socket servers.",
  },
  "cpus-processors": {
    title: "CPUs & Processors: Intel Xeon, Core & AMD EPYC",
    description:
      "Shop CPUs and processors: Intel Xeon, Core, AMD EPYC and Ryzen for servers and workstations. Tray and retail boxed, tested and ready to ship.",
    keywords: ["CPU", "processors", "Intel Xeon", "AMD EPYC", "Intel Core", "AMD Ryzen"],
    intro: "Server, workstation and desktop processors from Intel and AMD.",
  },
  "network-interface-cards": {
    title: "Network Interface Cards: 10G, 25G & 100G NICs",
    description:
      "Server NICs from Intel, Broadcom, Mellanox ConnectX, Dell, HPE & QLogic. 1G, 10G, 25G, 40G and 100G PCIe network adapters, OCP and standard, in stock.",
    keywords: ["network interface card", "10G NIC", "25G NIC", "Mellanox ConnectX", "Intel X710", "Broadcom NIC", "server NIC"],
    intro: "PCIe and OCP network adapters from Intel, Broadcom, Mellanox, QLogic and OEM Dell / HPE.",
  },
  "raid-controllers": {
    title: "RAID Controllers: Dell PERC, HPE Smart Array, LSI",
    description:
      "RAID and HBA controllers: Dell PERC, HPE Smart Array, Broadcom / LSI MegaRAID and Adaptec. SAS/SATA/NVMe tri-mode cards with cache, tested and ready to ship.",
    keywords: ["RAID controller", "Dell PERC", "HPE Smart Array", "LSI MegaRAID", "Broadcom HBA", "SAS controller"],
    intro: "Dell PERC, HPE Smart Array, Broadcom / LSI MegaRAID and Adaptec RAID controllers and HBAs.",
  },
  "wireless-access-points": {
    title: "Wireless Access Points: Cisco, Meraki, Aruba, Ruckus",
    description:
      "Enterprise wireless access points from Cisco, Meraki, Aruba, Ruckus and Ubiquiti. Wi-Fi 5 and Wi-Fi 6 APs, indoor and outdoor, new and refurbished.",
    keywords: ["wireless access point", "Cisco access point", "Meraki AP", "Aruba AP", "Ruckus", "Ubiquiti UniFi", "Wi-Fi 6 access point"],
    intro: "Enterprise Wi-Fi access points from Cisco, Meraki, Aruba, Ruckus and Ubiquiti.",
  },
  ups: {
    title: "UPS Battery Backup: APC, Eaton & Tripp Lite",
    description:
      "Rackmount and tower UPS systems from APC, Eaton and Tripp Lite. Battery backup for servers and network racks, new and refurbished, ships fast.",
    keywords: ["UPS", "rackmount UPS", "APC Smart-UPS", "Eaton UPS", "Tripp Lite UPS", "server battery backup"],
    intro: "Rackmount and tower UPS systems from APC, Eaton and Tripp Lite.",
  },
  "power-distribution-unit-pdu": {
    title: "Rack PDUs: APC, Eaton, Raritan & Tripp Lite",
    description:
      "Rack power distribution units from APC, Eaton, Raritan and Tripp Lite. Basic, metered and switched PDUs for server racks, new and refurbished, in stock.",
    keywords: ["PDU", "rack PDU", "metered PDU", "switched PDU", "APC PDU", "Raritan PDU"],
    intro: "Basic, metered and switched rack PDUs from APC, Eaton, Raritan and Tripp Lite.",
  },
};

export function categorySeo(slug: string): CategorySeo | undefined {
  return CATEGORY_SEO[slug];
}

export function categoryFallbackMeta(name: string) {
  return {
    title: `${name}: New & Certified Refurbished`,
    description: `Shop ${name}: new, used and certified refurbished from leading enterprise brands. Tested, in stock and ready to ship from Power Line Devices.`,
  };
}
