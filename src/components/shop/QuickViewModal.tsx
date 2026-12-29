"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BadgeCheck, GitCompareArrows, Package, X } from "lucide-react";
import { useShopTools } from "@/context/ShopToolsContext";
import AddToCartButton from "@/components/AddToCartButton";
import { discountPercent, formatMoney } from "@/lib/format";
import { useToast } from "@/components/Toast";
import { EASE } from "@/lib/motion";

export default function QuickViewModal() {
  const { quickView: product, closeQuickView, toggleCompare, isComparing } = useShopTools();
  const { toast } = useToast();

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeQuickView();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [product, closeQuickView]);

  const image = product?.image || product?.images?.find((i) => i.isPrimary)?.url || product?.images?.[0]?.url;
  const off = product ? discountPercent(product.price, product.compareAtPrice) : 0;
  const inStock = (product?.stock ?? 0) > 0;

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          key="qv"
          className="fixed inset-0 z-[120] flex items-end justify-center bg-[#030816]/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuickView}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${product.title}`}
            className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-white text-[#0b1220] shadow-2xl sm:rounded-3xl md:grid-cols-2"
            initial={{ y: 40, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-gray-100 text-slate-600 transition hover:bg-[#0066ff] hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="relative flex aspect-square items-center justify-center bg-gradient-to-br from-[#f3f6ff] to-white p-8">
              {off > 0 ? (
                <span className="absolute left-4 top-4 rounded-full bg-sale px-3 py-1 text-xs font-bold uppercase text-white">Save {off}%</span>
              ) : null}
              {image ? (
                <Image src={image} alt={product.title} fill sizes="(min-width: 768px) 448px, 100vw" className="object-contain p-8" />
              ) : (
                <Package size={96} className="text-[#0066ff]/40" />
              )}
            </div>

            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0066ff]">
                {product.brand?.name ?? "Hardware"} · {product.category?.name ?? "Enterprise"}
              </p>
              <h2 className="mt-2 font-display text-xl font-bold leading-snug sm:text-2xl">{product.title}</h2>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold text-navy">{formatMoney(product.price)}</span>
                {product.compareAtPrice && product.compareAtPrice > product.price ? (
                  <span className="text-base text-slate-400 line-through">{formatMoney(product.compareAtPrice)}</span>
                ) : null}
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                {[
                  ["SKU", product.sku],
                  ["MPN", product.mpn],
                  ["Condition", product.condition],
                  ["Availability", inStock ? `${product.stock} in stock` : "Request a quote"],
                ]
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k} className="rounded-xl border border-gray-100 bg-[#f8fafc] px-3 py-2">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{k}</dt>
                      <dd className="mt-0.5 truncate font-semibold">{v}</dd>
                    </div>
                  ))}
              </dl>

              {product.features?.length ? (
                <ul className="mt-5 space-y-1.5 text-sm text-slate-600">
                  {product.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex gap-2">
                      <BadgeCheck size={16} className="mt-0.5 shrink-0 text-[#0066ff]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <AddToCartButton
                  productId={product.id}
                  product={product}
                  label="Add to cart"
                  className="flex-1 rounded-full bg-[#0066ff] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0052cc]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const r = toggleCompare(product);
                    if (r === "full") toast("You can compare up to 4 products.", "warning");
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition ${
                    isComparing(product.id) ? "border-[#0066ff] bg-[#0066ff]/10 text-[#0066ff]" : "border-gray-200 hover:border-[#0066ff] hover:text-[#0066ff]"
                  }`}
                >
                  <GitCompareArrows size={16} /> {isComparing(product.id) ? "Comparing" : "Compare"}
                </button>
              </div>
              <Link
                href={`/product/${product.slug}`}
                onClick={closeQuickView}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0066ff] hover:underline"
              >
                View full details <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
