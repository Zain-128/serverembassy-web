"use client";

import { useState } from "react";
import type { Category, Product } from "@/types/store";
import ProductCard from "@/components/ProductCard";
import { useGetProductsQuery } from "@/store/storeApi";

const FIGMA_TABS = [
  { slug: "all", name: "FEATURE PRODUCTS" },
  { slug: "server-hard-drive", name: "SERVER HARD DRIVES" },
  { slug: "power-supplies", name: "POWER SUPPLIES" },
  { slug: "solid-state-drives", name: "SOLID STATE DRIVES" },
  { slug: "server-memory", name: "SERVER MEMORY" },
  { slug: "network-switches", name: "NETWORK SWITCHES" },
];

export default function FeatureProducts({
  fallbackProducts = [],
  theme = "dark",
}: {
  categories?: Category[];
  fallbackProducts?: Product[];
  theme?: "dark" | "light";
}) {
  const isLight = theme === "light";
  const [active, setActive] = useState("all");

  const { data: categoryProductRes, isFetching } = useGetProductsQuery({
    category: active !== "all" ? active : undefined,
    featured: active === "all" ? true : undefined,
    limit: 4,
  });

  const apiProducts = categoryProductRes?.items ?? [];

  let displayProducts = apiProducts;
  if (displayProducts.length === 0) {
    if (active !== "all") {
      const filtered = fallbackProducts.filter(
        (p) => p.category?.slug === active || p.category?.id === active
      );
      displayProducts = filtered.length > 0 ? filtered.slice(0, 4) : fallbackProducts.slice(0, 4);
    } else {
      displayProducts = fallbackProducts.slice(0, 4);
    }
  }

  return (
    <section
      id="featured"
      className={isLight ? "bg-white text-[#0b1220]" : "bg-black text-white"}
    >
      <div className="container-se py-12 md:py-16">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <h2
            className={`font-display text-xl font-bold uppercase tracking-[0.04em] sm:text-2xl ${
              isLight ? "text-[#0066ff]" : "text-white"
            }`}
          >
            FEATURE PRODUCTS
          </h2>

          {/* Navigation Tabs */}
          <nav
            className="flex flex-wrap items-center gap-x-4 gap-y-2 overflow-x-auto"
            aria-label="Feature product categories"
          >
            {FIGMA_TABS.map((tab) => {
              const isActive = tab.slug === active;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => setActive(tab.slug)}
                  className={`relative whitespace-nowrap pb-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] transition-colors duration-200 ${
                    isActive
                      ? isLight
                        ? "text-[#0066ff]"
                        : "text-white"
                      : isLight
                        ? "text-slate-500 hover:text-[#0b1220]"
                        : "text-white/60 hover:text-white"
                  }`}
                >
                  {tab.name}
                  {isActive ? (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#0066ff]" />
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>

        {/* 4-column Product Grid */}
        <div className={`grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 transition-opacity duration-300 ${
          isFetching ? "opacity-60" : "opacity-100"
        }`}>
          {displayProducts.map((product, i) => (
            <ProductCard key={`${product.id}-${i}`} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

