"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Cpu, Eye, GitCompareArrows, HardDrive, Heart, Server, Star } from "lucide-react";
import { discountPercent, formatMoney } from "@/lib/format";
import type { Product } from "@/types/store";
import { useIsTouch } from "@/lib/motion";
import AddToCartButton from "@/components/AddToCartButton";
import { useWishlist } from "@/lib/wishlist";
import { useShopTools } from "@/context/ShopToolsContext";
import { useToast } from "@/components/Toast";
import { useTheme } from "@/context/ThemeContext";
import { useClientValue } from "@/lib/clientValue";

function primaryImage(product: Product) {
  return product.image || product.images?.find((img) => img.isPrimary)?.url || product.images?.[0]?.url;
}

function Fallback({ product }: { product: Product }) {
  const slug = product.category?.slug?.toLowerCase() ?? "";
  const Icon = /drive|hdd|ssd|storage/.test(slug) ? HardDrive : /cpu|processor|memory/.test(slug) ? Cpu : Server;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
      <Icon size={34} strokeWidth={1.5} className="text-[#0066ff]/60" />
      <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-500">{product.sku}</span>
    </div>
  );
}

const CONDITION_STYLE: Record<string, string> = {
  New: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "Certified Refurbished": "bg-blue-50 text-[#0066ff] ring-blue-200",
  Used: "bg-amber-50 text-amber-700 ring-amber-200",
};

/**
 * Product tile used across the shop, homepage sections and related products.
 * `compact` trims the body for dense rows (e.g. the 6-up deals strip).
 */
export default function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const off = discountPercent(product.price, product.compareAtPrice);
  const href = `/product/${product.slug}`;
  const touch = useIsTouch();
  const { theme } = useTheme();
  // Saved choices (theme, wishlist, compare) load before late-hydrating lists do,
  // so match the server markup first and apply them right after.
  const hydrated = useClientValue(() => true, false);
  const dark = hydrated && theme === "dark";
  const { isWishlisted, toggle } = useWishlist();
  const favorited = hydrated && isWishlisted(product.id);
  const { openQuickView, toggleCompare, isComparing } = useShopTools();
  const comparing = hydrated && isComparing(product.id);
  const { toast } = useToast();
  const [imgFailed, setImgFailed] = useState(false);
  const image = primaryImage(product);
  const inStock = product.stock > 0;
  const showRating = (product.rating ?? 0) > 0 && (product.reviewCount ?? 0) > 0;
  const condition = product.condition === "Certified Refurbished" ? "Refurbished" : product.condition;

  const action = (active: boolean) =>
    `grid h-8 w-8 place-items-center rounded-full shadow-sm ring-1 backdrop-blur transition hover:scale-110 ${
      active
        ? "bg-[#0066ff] text-white ring-[#0066ff]"
        : "bg-white/95 text-slate-600 ring-black/5 hover:bg-[#0066ff] hover:text-white"
    }`;

  return (
    <article
      className={`group relative flex h-full flex-col rounded-2xl p-2 ring-1 transition-all duration-300 hover:-translate-y-1 ${
        dark
          ? "bg-[#0b1220] ring-white/10 hover:ring-[#0066ff]/60 hover:shadow-[0_24px_50px_-20px_rgba(0,102,255,0.45)]"
          : "bg-white ring-[#e3eaf5] shadow-[0_1px_2px_rgba(14,36,71,0.04)] hover:ring-[#0066ff]/35 hover:shadow-[0_24px_50px_-22px_rgba(14,36,71,0.28)]"
      }`}
    >
      {/* Image well */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-[#f6f9fe] to-[#edf2fa]">
        <Link href={href} aria-label={product.title} className="relative block aspect-square">
          {image && !imgFailed ? (
            <Image
              src={image}
              alt={product.title}
              fill
              sizes={compact ? "(min-width: 1024px) 16vw, 45vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"}
              className="object-contain p-5 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <Fallback product={product} />
          )}
        </Link>

        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {off > 0 ? (
            <span className="rounded-full bg-sale px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">-{off}%</span>
          ) : null}
          {condition && !compact ? (
            <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ${CONDITION_STYLE[product.condition] ?? CONDITION_STYLE.Used}`}>
              {condition}
            </span>
          ) : null}
        </div>

        <div
          className={`absolute right-2.5 top-2.5 flex flex-col gap-1.5 transition-all duration-300 ${
            touch ? "" : "translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
          }`}
        >
          <button
            type="button"
            onClick={() => toggle(product.id, product.title)}
            className={action(favorited)}
            aria-label={favorited ? "Remove from wishlist" : "Save to wishlist"}
            title={favorited ? "Saved" : "Save"}
          >
            <Heart size={14} className={favorited ? "fill-current" : ""} />
          </button>
          <button type="button" onClick={() => openQuickView(product)} className={action(false)} aria-label="Quick view" title="Quick view">
            <Eye size={14} />
          </button>
          <button
            type="button"
            onClick={() => {
              if (toggleCompare(product) === "full") toast("You can compare up to 4 products.", "warning");
            }}
            className={action(comparing)}
            aria-label={comparing ? "Remove from compare" : "Add to compare"}
            aria-pressed={comparing}
            title="Compare"
          >
            <GitCompareArrows size={14} />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className={`flex flex-1 flex-col px-2 pb-1.5 ${compact ? "pt-2.5" : "pt-3.5"}`}>
        <p className="truncate text-[11px] font-bold uppercase tracking-[0.12em] text-[#0066ff]">
          {product.brand?.name ?? product.category?.name ?? "Hardware"}
        </p>
        <h3 className={`mt-1 line-clamp-2 font-semibold leading-snug ${compact ? "text-[13px]" : "text-sm sm:text-[15px]"} ${dark ? "text-white" : "text-[#0b1220]"}`}>
          <Link href={href} className="transition-colors hover:text-[#0066ff]">
            {product.title}
          </Link>
        </h3>

        {!compact ? (
          <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-500">
            <span className="font-mono">SKU {product.sku}</span>
            {showRating ? (
              <span className="inline-flex items-center gap-0.5">
                <Star size={11} className="fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            ) : null}
          </div>
        ) : null}

        <div className="mt-auto pt-3">
          <p className="flex items-center gap-1.5 text-[11px] font-medium">
            <span className={`h-1.5 w-1.5 rounded-full ${inStock ? "bg-emerald-500" : "bg-amber-500"}`} />
            <span className={inStock ? "text-emerald-600" : "text-amber-600"}>{inStock ? "In stock" : "Request quote"}</span>
          </p>
          <div className="mt-1.5 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <p className={`font-display font-bold leading-none ${compact ? "text-base" : "text-lg"} ${dark ? "text-white" : "text-[#0b1220]"}`}>
                {formatMoney(product.price)}
              </p>
              {product.compareAtPrice && product.compareAtPrice > product.price ? (
                <p className="mt-1 text-xs text-slate-400 line-through">{formatMoney(product.compareAtPrice)}</p>
              ) : null}
            </div>
            <AddToCartButton
              productId={product.id}
              label="Add"
              className="shrink-0 rounded-full bg-[#0066ff] px-4 py-2 text-xs font-bold text-white shadow-[0_6px_16px_rgba(0,102,255,0.35)] transition hover:bg-[#0052cc] active:scale-95"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
