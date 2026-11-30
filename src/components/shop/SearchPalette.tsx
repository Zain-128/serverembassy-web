"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Loader2, Package, Search, X } from "lucide-react";
import { useShopTools } from "@/context/ShopToolsContext";
import { useGetProductsQuery } from "@/store/storeApi";
import { formatMoney } from "@/lib/format";
import { EASE } from "@/lib/motion";

const POPULAR = [
  { label: "Server Memory", href: "/shop/server-memory" },
  { label: "Network Switches", href: "/shop/network-switches" },
  { label: "Server Hard Drives", href: "/shop/server-hard-drive" },
  { label: "Power Supplies", href: "/shop/power-supplies" },
  { label: "Transceivers", href: "/shop/transceiver" },
  { label: "Firewalls", href: "/shop/firewalls" },
];

function useDebounced<T>(value: T, ms: number) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

/** Ctrl/⌘ + K product search with live results from the catalog. */
export default function SearchPalette() {
  const { searchOpen, setSearchOpen } = useShopTools();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const term = useDebounced(q.trim(), 250);
  const { data, isFetching } = useGetProductsQuery({ q: term, limit: 6 }, { skip: term.length < 2 });
  const results = term.length >= 2 ? data?.items ?? [] : [];

  useEffect(() => {
    if (!searchOpen) return;
    setTimeout(() => input.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSearchOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const close = () => {
    setSearchOpen(false);
    setQ("");
  };

  function submit(e: FormEvent) {
    e.preventDefault();
    const next = q.trim();
    router.push(next ? `/shop?q=${encodeURIComponent(next)}` : "/shop");
    close();
  }

  return (
    <AnimatePresence>
      {searchOpen ? (
        <motion.div
          className="fixed inset-0 z-[130] flex items-start justify-center bg-[#030816]/70 px-3 pt-[10vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white text-[#0b1220] shadow-2xl"
            initial={{ y: -16, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={submit} className="flex items-center gap-3 border-b border-gray-100 px-5 py-4">
              {isFetching ? <Loader2 size={20} className="animate-spin text-[#0066ff]" /> : <Search size={20} className="text-[#0066ff]" />}
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search SKU, part number, brand or product…"
                className="flex-1 bg-transparent text-base outline-none placeholder:text-slate-400"
                aria-label="Search products"
              />
              <kbd className="hidden rounded border border-gray-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 sm:block">ESC</kbd>
              <button type="button" onClick={close} aria-label="Close search" className="text-slate-400 hover:text-[#0b1220] sm:hidden">
                <X size={20} />
              </button>
            </form>

            <div className="max-h-[60vh] overflow-y-auto p-3" data-lenis-prevent>
              {results.length ? (
                <ul>
                  {results.map((p) => {
                    const img = p.image || p.images?.[0]?.url;
                    return (
                      <li key={p.id}>
                        <Link
                          href={`/product/${p.slug}`}
                          onClick={close}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-[#f3f6ff]"
                        >
                          <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-gray-100 bg-white">
                            {img ? <Image src={img} alt="" fill sizes="48px" className="object-contain p-1" /> : <Package size={18} className="text-slate-300" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold">{p.title}</span>
                            <span className="block truncate text-xs text-slate-500">
                              {p.brand?.name} · SKU {p.sku}
                            </span>
                          </span>
                          <span className="font-display text-sm font-bold text-[#0066ff]">{formatMoney(p.price)}</span>
                        </Link>
                      </li>
                    );
                  })}
                  <li>
                    <button
                      type="submit"
                      onClick={submit}
                      className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-semibold text-[#0066ff] hover:bg-[#f3f6ff]"
                    >
                      See all results for “{q.trim()}” <ArrowRight size={15} />
                    </button>
                  </li>
                </ul>
              ) : term.length >= 2 && !isFetching ? (
                <p className="px-3 py-8 text-center text-sm text-slate-500">
                  No matches for “{term}”. Try a part number, or{" "}
                  <Link href="/contact" onClick={close} className="font-semibold text-[#0066ff] hover:underline">
                    ask us to source it
                  </Link>
                  .
                </p>
              ) : (
                <div className="px-3 py-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Popular categories</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {POPULAR.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={close}
                        className="rounded-full border border-gray-200 px-3.5 py-1.5 text-sm font-medium transition hover:border-[#0066ff] hover:bg-[#0066ff] hover:text-white"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
