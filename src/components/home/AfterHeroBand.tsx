"use client";

import Link from "next/link";
import { Contact, Network, Rocket } from "lucide-react";
import type { Banner, Brand, Product } from "@/types/store";
import Reveal from "@/components/Reveal";
import BrandLogoSlider from "./BrandLogoSlider";
import PromoTile from "./PromoTile";

const features = [
  {
    icon: Network,
    title: "International Shipment",
    text: "Fast, fully tracked global shipping for enterprise servers, networking gear, and replacement components.",
  },
  {
    icon: Rocket,
    title: "Express Replacement",
    text: "Rapid advance replacement and hassle-free RMA processing on warranty coverage.",
  },
  {
    icon: Contact,
    title: "Dedicated Support",
    text: "Connect with our hardware specialists for custom configurations, bulk pricing, and technical help.",
    href: "/contact",
  },
];

type PromoCard = {
  key: string;
  badge: string;
  title: string;
  text: string;
  href: string;
  product?: Product;
};

function buildPromos(banners: Banner[], products: Product[]): PromoCard[] {
  const half = banners
    .filter((b) => b.active && b.size !== "hero")
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 2);

  if (half.length >= 2) {
    return half.map((b, i) => ({
      key: b.id,
      badge: "On Sale This Week",
      title: b.title || "Better Quality, Better Service for Your Enterprise",
      text: b.subtitle || "Browse certified enterprise servers, storage arrays, and high-performance networking equipment.",
      href: b.href || "/shop",
      product: products[i],
    }));
  }

  return [
    {
      key: "promo-1",
      badge: "On Sale This Week",
      title: "Better Quality, Better Service for Your Enterprise",
      text: "Browse certified enterprise servers, storage arrays, and high-performance networking equipment.",
      href: "/shop",
      product: products[0],
    },
    {
      key: "promo-2",
      badge: "On Sale This Week",
      title: "Better Quality, Better Service for Your Enterprise",
      text: "Browse certified enterprise servers, storage arrays, and high-performance networking equipment.",
      href: "/shop?sort=newest",
      product: products[1],
    },
  ];
}

export default function AfterHeroBand({
  brands,
  banners,
  products = [],
  theme = "dark",
}: {
  brands: Brand[];
  banners: Banner[];
  products?: Product[];
  theme?: "dark" | "light";
}) {
  const isLight = theme === "light";
  const promos = buildPromos(banners, products);

  return (
    <section className={isLight ? "bg-white text-[#0b1220]" : "bg-[#05070c] text-white"}>
      {/* Brand Logo Slider from Figma */}
      <BrandLogoSlider theme={theme} />

      <div className="container-se py-14 md:py-16">
        {/* Feature trio */}
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {features.map((item, i) => {
            const body = (
              <>
                <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-[#0066ff] text-white shadow-[0_10px_24px_rgba(0,102,255,0.35)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                  <item.icon size={22} strokeWidth={1.8} />
                </span>
                <h3
                  className={`font-display text-lg font-semibold transition group-hover:text-brand ${
                    isLight ? "text-[#0b1220]" : "text-white"
                  }`}
                >
                  {item.title}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${isLight ? "text-slate-600" : "text-white/55"}`}>
                  {item.text}
                </p>
              </>
            );
            return (
              <Reveal key={item.title} delay={i * 80}>
                {item.href ? (
                  <Link href={item.href} className={`group block h-full rounded-2xl p-6 ring-1 transition-all duration-300 hover:-translate-y-1 ${
                    isLight
                      ? "bg-[#f6f9fe] ring-[#e3eaf5] hover:bg-white hover:shadow-[0_20px_40px_-20px_rgba(14,36,71,0.25)]"
                      : "bg-white/[0.04] ring-white/10 hover:ring-[#0066ff]/50"
                  }`}>
                    {body}
                  </Link>
                ) : (
                  <div className={`group block h-full rounded-2xl p-6 ring-1 transition-all duration-300 hover:-translate-y-1 ${
                    isLight
                      ? "bg-[#f6f9fe] ring-[#e3eaf5] hover:bg-white hover:shadow-[0_20px_40px_-20px_rgba(14,36,71,0.25)]"
                      : "bg-white/[0.04] ring-white/10 hover:ring-[#0066ff]/50"
                  }`}>{body}</div>
                )}
              </Reveal>
            );
          })}
        </div>

        {/* Mid headline */}
        <div className="mx-auto mt-16 max-w-4xl text-center md:mt-20">
          <h2
            className={`font-display text-[clamp(1.75rem,4.2vw,3.25rem)] font-bold uppercase leading-[1.05] tracking-[-0.02em] ${
              isLight ? "text-[#0066ff]" : "text-white"
            }`}
          >
            Shop new, used & refurbished
          </h2>
          <p
            className={`mt-3 font-display text-[clamp(0.95rem,2vw,1.35rem)] font-medium uppercase tracking-[0.08em] ${
              isLight ? "text-[#0b1220]" : "text-white/70"
            }`}
          >
            Servers, storage & networking
          </p>
        </div>

        {/* Promo pair */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {promos.map((promo, i) => (
            <Reveal key={promo.key} delay={i * 100}>
              <PromoTile
                badge={promo.badge}
                title={promo.title}
                text={promo.text}
                href={promo.href}
                image={i === 0 ? "/images/home/deal-network-1.png" : "/images/home/deal-psu.png"}
                tone={i === 0 ? "navy" : "blue"}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
