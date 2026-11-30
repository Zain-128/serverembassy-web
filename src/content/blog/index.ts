import type { BlogPost } from "@/lib/blog/types";
import { post as ciscoAsaEndOfLifeFirewallMigration } from "./cisco-asa-end-of-life-firewall-migration";
import { post as ciscoCatalyst9300Replace2960x3850 } from "./cisco-catalyst-9300-replace-2960x-3850";
import { post as enterpriseHardDriveShortage2026 } from "./enterprise-hard-drive-shortage-2026";
import { post as intelXeonVsAmdEpycServerCpuUpgradeGuide } from "./intel-xeon-vs-amd-epyc-server-cpu-upgrade-guide";
import { post as refurbishedServersDellPoweredgeHpeProliant2026 } from "./refurbished-servers-dell-poweredge-hpe-proliant-2026";
import { post as sasVsSataVsNvmeServerSsdGuide } from "./sas-vs-sata-vs-nvme-server-ssd-guide";
import { post as serverMemoryPrices2026Ddr4Ddr5Guide } from "./server-memory-prices-2026-ddr4-ddr5-guide";
import { post as serverPowerSupplyGuideDellHpe } from "./server-power-supply-guide-dell-hpe";
import { post as serverSparePartsStrategyThirdPartyMaintenance } from "./server-spare-parts-strategy-third-party-maintenance";
import { post as sfpVsQsfpTransceiverGuide } from "./sfp-vs-qsfp-transceiver-guide";

// Display order on /blog when dates are equal (sort is stable): first = featured.
export const BLOG_POSTS: BlogPost[] = [
  serverMemoryPrices2026Ddr4Ddr5Guide,
  enterpriseHardDriveShortage2026,
  ciscoAsaEndOfLifeFirewallMigration,
  ciscoCatalyst9300Replace2960x3850,
  sfpVsQsfpTransceiverGuide,
  refurbishedServersDellPoweredgeHpeProliant2026,
  sasVsSataVsNvmeServerSsdGuide,
  intelXeonVsAmdEpycServerCpuUpgradeGuide,
  serverPowerSupplyGuideDellHpe,
  serverSparePartsStrategyThirdPartyMaintenance,
];
