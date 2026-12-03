"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Cpu, Eye, GitCompareArrows, HardDrive, Heart, Server } from "lucide-react";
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
    `grid h-8 w-8 place-items-center rounded-full transition ${
      active ? "bg-[#0066ff] text-white" : "bg-[#ffffff] text-slate-600 shadow-sm hover:bg-[#0066ff] hover:text-white"
    }`;
  const reveal = touch ? "" : "opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100";

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-[border-color,box-shadow] duration-300 ${
        dark
          ? "border-white/10 bg-[#0e1728] hover:border-[#3d8bff]/70"
          : "border-[#e0e8f4] bg-[#ffffff] hover:border-[#0066ff]/50 hover:shadow-[0_16px_36px_-18px_rgba(14,36,71,0.35)]"
      }`}
    >
      <div className={`relative ${dark ? "bg-[#e6ebf3]" : "bg-[#f3f6fb]"}`}>
        <Link href={href} aria-label={product.title} className={`relative block ${compact ? "aspect-[4/3]" : "aspect-[16/10]"}`}>
          {image && !imgFailed ? (
            <Image
              src={image}
              alt={product.title}
              fill
              sizes={compact ? "(min-width: 1024px) 16vw, 45vw" : "(min-width: 1024px) 25vw, 50vw"}
              className={`object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.05] ${compact ? "p-3" : "p-3 sm:p-5"}`}
              onError={() => setImgFailed(true)}
            />
          ) : (
            <Fallback product={product} />
          )}
        </Link>

        <div className="absolute right-2 top-2 flex gap-1.5">
          {!compact ? (
            <div className={`hidden gap-1.5 sm:flex ${reveal}`}>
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
        </div>
      </div>

      <div className={`flex flex-1 flex-col ${compact ? "p-3" : "p-3 sm:p-4"}`}>
        <h3 className={`line-clamp-2 font-semibold leading-snug tracking-normal ${compact ? "text-[13px]" : "text-[13px] sm:text-[15px]"} ${dark ? "text-white" : "text-[#0b1220]"}`}>
          <Link href={href} title={product.title} className="transition-colors hover:text-[#0066ff]">
            {shortTitle(product)}
          </Link>
        </h3>
        <p className={`mt-1 truncate font-mono text-[11px] ${quiet}`}>{product.sku}</p>

        <div className="mt-auto pt-3">
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className={`font-display font-bold leading-none tracking-tight ${compact ? "text-lg" : "text-lg sm:text-xl"} ${dark ? "text-white" : "text-[#0b1220]"}`}>
              {formatMoney(product.price)}
            </span>
            {off > 0 && product.compareAtPrice ? (
              <>
                <span className={`text-xs line-through ${quiet}`}>{formatMoney(product.compareAtPrice)}</span>
                {!compact ? <span className={`text-xs font-bold ${dark ? "text-[#ff8a8a]" : "text-sale"}`}>{off}% off</span> : null}
              </>
            ) : null}
          </p>
          {!compact ? (
            <p className={`mt-1.5 flex items-center gap-1.5 text-xs ${quiet}`}>
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${inStock ? "bg-emerald-500" : "bg-amber-500"}`} />
              <span className="truncate">
                {inStock ? "In stock" : "Request quote"}
                {condition ? `, ${condition.toLowerCase()}` : ""}
              </span>
            </p>
          ) : null}
          <AddToCartButton
            productId={product.id}
            label="Add to cart"
            className={`mt-3 flex w-full items-center justify-center rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors hover:bg-[#0066ff] hover:text-white ${
              dark ? "bg-[#17305c] text-white" : "bg-[#e8f0fe] text-[#0052cc]"
            }`}
          />
        </div>
      </div>
    </article>
  );
}
