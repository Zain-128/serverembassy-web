"use client";

import Link from "next/link";
import { useState } from "react";
import { Cpu, Eye, GitCompareArrows, HardDrive, Heart, Server } from "lucide-react";
import { discountPercent, formatMoney } from "@/lib/format";
import type { Product } from "@/types/store";
import { useIsTouch } from "@/lib/motion";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCutout from "@/components/ProductCutout";
import { useWishlist } from "@/lib/wishlist";
import { useShopTools } from "@/context/ShopToolsContext";
import { useToast } from "@/components/Toast";
import { useTheme } from "@/context/ThemeContext";
import { useClientValue } from "@/lib/clientValue";

function primaryImage(product: Product) {
  return product.image || product.images?.find((img) => img.isPrimary)?.url || product.images?.[0]?.url;
}

/** Catalog titles repeat the part number first ("ABC123 - Micron 512MB…"); the card shows it separately. */
function shortTitle(product: Product) {
  const { title, sku } = product;
  if (!title.toLowerCase().startsWith(sku.toLowerCase())) return title;
  return title.slice(sku.length).replace(/^[\s\-–—:|,]+/, "") || title;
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
  const quiet = dark ? "text-[#93a3bd]" : "text-slate-500";
  const condition = product.condition === "Certified Refurbished" ? "Refurbished" : product.condition;

  const action = (active: boolean) =>
    `grid h-8 w-8 place-items-center rounded-full backdrop-blur-md transition ${
      active
        ? "bg-[#0066ff] text-white"
        : dark
          ? "bg-white/15 text-white hover:bg-[#0066ff]"
          : "bg-[#ffffff]/80 text-slate-700 hover:bg-[#0066ff] hover:text-white"
    }`;
  const reveal = touch ? "" : "opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100";

  return (
    <article
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[20px] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 ${
        dark
          ? "bg-[linear-gradient(180deg,#14294d_0%,#0d1a32_58%,#0b1528_100%)] hover:shadow-[0_24px_50px_-20px_rgba(0,102,255,0.6)]"
          : "bg-[linear-gradient(180deg,#e9f1fe_0%,#f7faff_58%,#ffffff_100%)] shadow-[0_1px_3px_rgba(14,36,71,0.1)] hover:shadow-[0_24px_46px_-22px_rgba(14,36,71,0.4)]"
      }`}
    >
      {/* light behind the product, so dark hardware stands out */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 -z-10 aspect-[16/11] transition-opacity duration-500 ${
          dark
            ? "bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(130,178,255,0.68),rgba(70,130,240,0.3)_52%,transparent)] opacity-85 group-hover:opacity-100"
            : "bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,#ffffff,transparent)]"
        }`}
      />

      <Link href={href} aria-label={product.title} className={`relative block ${compact ? "aspect-[4/3]" : "aspect-[16/11]"}`}>
        {image && !imgFailed ? (
          <ProductCutout
            src={image}
            alt={product.title}
            onMissing={() => setImgFailed(true)}
            className={`absolute ${compact ? "inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)]" : "inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] sm:inset-x-8 sm:inset-y-6 sm:h-[calc(100%-3rem)] sm:w-[calc(100%-4rem)]"} drop-shadow-[0_14px_14px_rgba(3,8,22,0.4)] group-hover:scale-[1.06]`}
          />
        ) : (
          <Fallback product={product} />
        )}
      </Link>

      {off > 0 ? (
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#ffcc00] px-2 py-0.5 text-[11px] font-bold text-[#0b1220]">-{off}%</span>
      ) : null}

      <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => toggle(product.id, product.title)}
          className={`${action(favorited)} ${favorited ? "" : reveal}`}
          aria-label={favorited ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={favorited}
          title={favorited ? "Saved" : "Save"}
        >
          <Heart size={14} className={favorited ? "fill-current" : ""} />
        </button>
        {!compact ? (
          <div className={`hidden flex-col gap-1.5 sm:flex ${comparing ? "" : reveal}`}>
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
        ) : null}
      </div>

      <div className={`flex flex-1 flex-col ${compact ? "px-3.5 pb-3.5" : "px-3.5 pb-3.5 sm:px-5 sm:pb-5"}`}>
        <h3
          className={`line-clamp-2 font-semibold leading-snug tracking-normal ${compact ? "text-[13px]" : "text-[13px] sm:text-[15px]"} ${
            dark ? "text-white" : "text-[#0b1220]"
          }`}
        >
          <Link href={href} title={product.title} className="transition-colors hover:text-[#3d8bff]">
            {shortTitle(product)}
          </Link>
        </h3>
        <p className={`mt-1 truncate text-xs ${quiet}`}>
          {product.sku}
          {condition && !compact ? <span className="hidden sm:inline"> · {condition}</span> : null}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <p className="min-w-0">
            {off > 0 && product.compareAtPrice ? (
              <span className={`block text-xs leading-none line-through ${quiet}`}>{formatMoney(product.compareAtPrice)}</span>
            ) : null}
            <span className={`mt-1 block font-display font-bold leading-none tracking-tight ${compact ? "text-lg" : "text-lg sm:text-[22px]"} ${dark ? "text-white" : "text-[#0b1220]"}`}>
              {formatMoney(product.price)}
            </span>
            {!inStock ? <span className="mt-1 block text-xs font-semibold text-amber-500">Request quote</span> : null}
          </p>
          <AddToCartButton
            productId={product.id}
            product={product}
            label="Add to cart"
            iconOnly
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0066ff] text-white transition hover:scale-105 hover:bg-[#0052cc] active:scale-95"
          />
        </div>
      </div>
    </article>
  );
}
