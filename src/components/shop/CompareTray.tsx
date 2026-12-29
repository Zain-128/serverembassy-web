"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { GitCompareArrows, Package, Trash2, X } from "lucide-react";
import { COMPARE_LIMIT, useShopTools } from "@/context/ShopToolsContext";
import AddToCartButton from "@/components/AddToCartButton";
import { formatMoney } from "@/lib/format";
import { EASE } from "@/lib/motion";
import type { Product } from "@/types/store";

function thumb(p: Product) {
  return p.image || p.images?.find((i) => i.isPrimary)?.url || p.images?.[0]?.url;
}

/** Rows shown in the comparison table; spec rows are merged in after these. */
const BASE_ROWS: { label: string; get: (p: Product) => string | undefined }[] = [
  { label: "Price", get: (p) => formatMoney(p.price) },
  { label: "Brand", get: (p) => p.brand?.name },
  { label: "Category", get: (p) => p.category?.name },
  { label: "Condition", get: (p) => p.condition },
  { label: "SKU", get: (p) => p.sku },
  { label: "MPN", get: (p) => p.mpn },
  { label: "Availability", get: (p) => (p.stock > 0 ? `${p.stock} in stock` : "Quote") },
  { label: "Warranty", get: (p) => p.warranty },
];

export default function CompareTray() {
  const { compare, removeCompare, clearCompare, compareOpen, setCompareOpen } = useShopTools();

  const specLabels = Array.from(new Set(compare.flatMap((p) => (p.specs ?? []).map((s) => s.label)))).slice(0, 12);
  const rows = [
    ...BASE_ROWS,
    ...specLabels.map((label) => ({ label, get: (p: Product) => p.specs?.find((s) => s.label === label)?.value })),
  ];

  return (
    <>
      {/* Floating tray */}
      <AnimatePresence>
        {compare.length > 0 && !compareOpen ? (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-x-3 bottom-20 z-[70] mx-auto flex max-w-2xl items-center gap-3 rounded-2xl bg-[#030816] p-3 text-white shadow-[0_20px_60px_rgba(3,8,22,0.45)] ring-1 ring-white/10 lg:bottom-6"
          >
            <span className="hidden h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#0066ff] sm:grid">
              <GitCompareArrows size={18} />
            </span>
            <div className="flex min-w-0 flex-1 gap-2">
              {Array.from({ length: COMPARE_LIMIT }).map((_, i) => {
                const p = compare[i];
                return (
                  <div key={i} className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-white/10">
                    {p ? (
                      <>
                        {thumb(p) ? <Image src={thumb(p)!} alt={p.title} fill sizes="44px" className="object-contain p-1" /> : <Package size={18} />}
                        <button
                          type="button"
                          aria-label={`Remove ${p.title} from compare`}
                          onClick={() => removeCompare(p.id)}
                          className="absolute right-0 top-0 grid h-4 w-4 place-items-center rounded-bl bg-black/60"
                        >
                          <X size={10} />
                        </button>
                      </>
                    ) : (
                      <span className="text-[10px] text-white/35">+</span>
                    )}
                  </div>
                );
              })}
            </div>
            <button type="button" onClick={clearCompare} className="hidden text-xs text-white/60 hover:text-white sm:block">
              Clear
            </button>
            <button
              type="button"
              disabled={compare.length < 2}
              onClick={() => setCompareOpen(true)}
              className="rounded-full bg-[#0066ff] px-4 py-2.5 text-sm font-semibold transition hover:bg-[#0052cc] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Compare ({compare.length})
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Full comparison sheet */}
      <AnimatePresence>
        {compareOpen ? (
          <motion.div
            className="fixed inset-0 z-[120] flex items-end bg-[#030816]/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCompareOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Compare products"
              data-lenis-prevent
              className="max-h-[88vh] w-full overflow-auto rounded-t-3xl bg-white text-[#0b1220] shadow-2xl"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.4, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white/95 px-5 py-4 backdrop-blur sm:px-8">
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.04em] text-[#0066ff]">Compare products</h2>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={clearCompare} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-slate-500 hover:text-sale">
                    <Trash2 size={15} /> Clear all
                  </button>
                  <button
                    type="button"
                    aria-label="Close compare"
                    onClick={() => setCompareOpen(false)}
                    className="grid h-9 w-9 place-items-center rounded-full bg-gray-100 hover:bg-[#0066ff] hover:text-white"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto px-5 pb-8 sm:px-8">
                <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
                  <thead>
                    <tr>
                      <th className="w-40" />
                      {compare.map((p) => (
                        <th key={p.id} className="p-3 align-top font-normal">
                          <div className="relative mx-auto aspect-square w-full max-w-[160px] rounded-2xl bg-[#f3f6ff]">
                            {thumb(p) ? <Image src={thumb(p)!} alt={p.title} fill sizes="160px" className="object-contain p-3" /> : null}
                            <button
                              type="button"
                              aria-label={`Remove ${p.title}`}
                              onClick={() => removeCompare(p.id)}
                              className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white text-slate-500 shadow hover:text-sale"
                            >
                              <X size={14} />
                            </button>
                          </div>
                          <Link href={`/product/${p.slug}`} onClick={() => setCompareOpen(false)} className="mt-3 line-clamp-2 block text-left font-semibold hover:text-[#0066ff]">
                            {p.title}
                          </Link>
                          <AddToCartButton
                            productId={p.id}
                            product={p}
                            label="Add to cart"
                            className="mt-3 w-full rounded-full bg-[#0066ff] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0052cc]"
                          />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, i) => (
                      <tr key={row.label} className={i % 2 ? "" : "bg-[#f8fafc]"}>
                        <th className="rounded-l-lg px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider text-slate-500">{row.label}</th>
                        {compare.map((p, j) => (
                          <td key={p.id} className={`px-3 py-2.5 ${j === compare.length - 1 ? "rounded-r-lg" : ""}`}>
                            {row.get(p) || <span className="text-slate-300">—</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
