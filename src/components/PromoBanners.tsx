"use client";

import { Sparkles } from "lucide-react";
import PromoTile from "@/components/home/PromoTile";
import type { Banner } from "@/types/store";
import Reveal from "@/components/Reveal";

const fallbackHardwareImages: Record<string, string> = {
  server: "/images/home/deal-network-1.png",
  dell: "/images/home/deal-network-1.png",
  poweredge: "/images/home/deal-network-1.png",
  cisco: "/images/home/deal-network-2.png",
  switch: "/images/home/deal-network-2.png",
  network: "/images/home/deal-network-2.png",
  storage: "/images/home/deal-hdd.png",
  drive: "/images/home/deal-hdd.png",
  hdd: "/images/home/deal-hdd.png",
  power: "/images/home/deal-psu.png",
  psu: "/images/home/deal-psu.png",
};

function getBannerImage(banner: Banner, index: number): string {
  if (banner.imageUrl && banner.imageUrl.startsWith("http")) {
    return banner.imageUrl;
  }

  const text = (banner.title + " " + banner.subtitle + " " + banner.href).toLowerCase();
  for (const [key, img] of Object.entries(fallbackHardwareImages)) {
    if (text.includes(key)) return img;
  }

  const defaults = [
    "/images/home/deal-network-1.png",
    "/images/home/deal-psu.png",
    "/images/home/deal-hdd.png",
    "/images/home/deal-network-2.png",
  ];
  return defaults[index % defaults.length];
}

export default function PromoBanners({ banners }: { banners: Banner[] }) {
  const tiles = banners
    .filter((b) => b.active && b.size !== "hero")
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(2, 6); // the first two are shown by AfterHeroBand

  if (!tiles.length) return null;

  return (
    <section className="container-se py-12">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand">
            <Sparkles size={14} /> Featured Promotions
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-navy dark:text-white">
            Special Hardware Deals & Offers
          </h2>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {tiles.map((banner, i) => (
          <Reveal key={banner.id} delay={(i % 2) * 90}>
            <PromoTile
              badge="On sale this week"
              title={banner.title}
              text={banner.subtitle}
              href={banner.href || "/shop"}
              cta={banner.ctaLabel || banner.cta || "Shop now"}
              image={getBannerImage(banner, i)}
              photo={Boolean(banner.imageUrl?.startsWith("http"))}
              tone={i % 3 === 1 ? "blue" : "navy"}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}