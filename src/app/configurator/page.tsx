import type { Metadata } from "next";
import PageBanner from "@/components/ui/PageBanner";
import { breadcrumbJsonLd } from "@/lib/seo";
import Configurator from "./Configurator";

export const metadata: Metadata = {
  title: "Custom Server Configurator: Dell PowerEdge, HPE ProLiant & Supermicro",
  description:
    "Spec a Dell PowerEdge, HPE ProLiant or Supermicro server: CPUs, memory, drives, RAID, networking and power. Send the build and get a quote.",
  alternates: { canonical: "/configurator" },
};

export default function ConfiguratorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Server Configurator", path: "/configurator" }])),
        }}
      />
      <PageBanner
        eyebrow="Build to spec"
        title="Configure your server"
        description="Pick a platform and the parts you need. We check compatibility and availability, then send you a quote."
        crumbs={[{ label: "Home", href: "/" }, { label: "Server Configurator" }]}
      />
      <Configurator />
    </>
  );
}
