"use client";

import Link from "next/link";
import type { Category } from "@/types/store";
import ProductVisual from "@/components/ProductVisual";
import { useGetProductsQuery } from "@/store/storeApi";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const CATEGORY_IMAGES: Record<string, string> = {
  "network-switches": "/images/categories/network-switches.webp",
  "server-memory": "/images/categories/server-memory.webp",
  "power-supplies": "/images/categories/power-supplies.webp",
  "transceiver": "/images/categories/transceiver.webp",
  "firewalls": "/images/categories/firewalls.webp",
  "server-hard-drive": "/images/categories/server-hard-drive.webp",
  "server-hard-drives": "/images/categories/server-hard-drive.webp",
  "storage-devices": "/images/categories/server-hard-drive.webp",
  "solid-state-drives": "/images/categories/server-hard-drive.webp",
  "switches": "/images/categories/network-switches.webp",
  "memory": "/images/categories/server-memory.webp",
  "servers": "/images/home/hero-left-tower.png",
  "rack-servers": "/images/home/hero-left-tower.png",
};

const FALLBACK_CATEGORIES: Category[] = [
  { id: "c-shd", name: "Server Hard Drives", slug: "server-hard-drive" } as unknown as Category,
  { id: "c-switches", name: "Network Switches", slug: "network-switches" } as unknown as Category,
  { id: "c-psu", name: "Power Supplies", slug: "power-supplies" } as unknown as Category,
  { id: "c-mem", name: "Server Memory", slug: "server-memory" } as unknown as Category,
  { id: "c-trans", name: "Transceivers", slug: "transceiver" } as unknown as Category,
  { id: "c-fw", name: "Firewalls & Security", slug: "firewalls" } as unknown as Category,
];

function CategoryTile({ category, theme = "dark" }: { category: Category; theme?: "dark" | "light" }) {
  const isLight = theme === "light";
  const isFallback = !category.slug || category.slug.startsWith("cat-");
  const { data } = useGetProductsQuery(
    {
      category: category.slug,
      limit: 1,
      inStock: true,
    },
    { skip: isFallback }
  );
  const product = data?.items?.[0];
  const count = (category as unknown as { count?: number }).count ?? data?.total ?? 0;
  const icon =
    category.icon ??
    (category.slug.includes("drive")
      ? "hdd"
      : category.slug.includes("switch")
        ? "switch"
        : "network");

  const imageSrc =
    CATEGORY_IMAGES[category.slug] ||
    CATEGORY_IMAGES[category.name.toLowerCase().replace(/\s+/g, "-")] ||
    (FALLBACK_CATEGORIES.find((c) => c.name.toLowerCase() === category.name.toLowerCase())
      ? CATEGORY_IMAGES[
          FALLBACK_CATEGORIES.find((c) => c.name.toLowerCase() === category.name.toLowerCase())!.slug
        ]
      : null);

  return (
    <Link
      href={`/shop/${category.slug}`}
      className={`group relative block aspect-[4/5] overflow-hidden rounded-2xl ring-1 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(0,102,255,0.5)] ${
        isLight ? "bg-[#eef3fa] ring-[#e3eaf5]" : "bg-[#0b1220] ring-white/10"
      }`}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={category.name}
          fill
          sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      ) : product ? (
        <div className="absolute inset-0 bg-white p-6">
          <ProductVisual product={product} icon={icon} className="h-full" />
        </div>
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#0a1d45] to-[#0066ff]" aria-hidden>
          <span className="font-display text-5xl font-black text-white/25">{category.name.slice(0, 1)}</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030816]/90 via-[#030816]/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 sm:p-4">
        <div className="min-w-0">
          <p className="line-clamp-2 text-sm font-bold uppercase leading-tight tracking-[0.04em] text-white">{category.name}</p>
          <p className="mt-1 text-[11px] font-medium text-white/65">{data?.total ? `${data.total.toLocaleString()} items` : "Explore"}</p>
        </div>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur transition-all duration-300 group-hover:bg-[#0066ff] group-hover:ring-[#0066ff]">
          <ArrowUpRight size={15} />
        </span>
      </div>
    </Link>
  );
}

export default function GoodCategories({
  categories,
  theme = "dark",
}: {
  categories: Category[];
  theme?: "dark" | "light";
}) {
  const isLight = theme === "light";
  const list = categories.length ? categories.slice(0, 6) : FALLBACK_CATEGORIES;

  return (
    <section className={isLight ? "bg-white text-[#0b1220]" : "bg-[#05070c] text-white"}>
      <div className="container-se py-12 md:py-14">
        <div className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <h2
            className={`font-display text-xl font-bold uppercase tracking-[0.04em] sm:text-2xl ${
              isLight ? "text-[#0066ff]" : "text-white"
            }`}
          >
            Featured Hardware Categories
          </h2>
          <p className={`text-sm ${isLight ? "text-slate-500" : "text-white/50"}`}>
            Don&apos;t miss out on this week&apos;s enterprise hardware deals
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {list.map((cat) => (
            <CategoryTile key={cat.id} category={cat} theme={theme} />
          ))}
        </div>
      </div>
    </section>
  );
}
