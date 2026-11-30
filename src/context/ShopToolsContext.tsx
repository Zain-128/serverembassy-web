"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { COMPARE_LIMIT, compareStore } from "@/lib/compareStore";
import type { Product } from "@/types/store";

/**
 * Client-side shopping helpers shared across the site:
 * - quick view: preview a product in a modal without leaving the page
 * - compare: up to 4 products side by side, kept in localStorage
 * - search: the Ctrl/⌘ + K product search palette
 */

export { COMPARE_LIMIT };

type ShopTools = {
  quickView: Product | null;
  openQuickView: (p: Product) => void;
  closeQuickView: () => void;

  compare: Product[];
  isComparing: (id: string) => boolean;
  toggleCompare: (p: Product) => "added" | "removed" | "full";
  removeCompare: (id: string) => void;
  clearCompare: () => void;
  compareOpen: boolean;
  setCompareOpen: (open: boolean) => void;

  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
};

const Ctx = createContext<ShopTools | null>(null);

export function ShopToolsProvider({ children }: { children: ReactNode }) {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const compare = useSyncExternalStore(compareStore.subscribe, compareStore.getSnapshot, compareStore.getServerSnapshot);
  const [compareOpen, setCompareOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Ctrl/⌘ + K opens search from anywhere.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isComparing = useCallback((id: string) => compare.some((p) => p.id === id), [compare]);

  const toggleCompare = useCallback(
    (p: Product): "added" | "removed" | "full" => {
      if (compare.some((c) => c.id === p.id)) {
        compareStore.set(compare.filter((c) => c.id !== p.id));
        return "removed";
      }
      if (compare.length >= COMPARE_LIMIT) return "full";
      compareStore.set([...compare, p]);
      return "added";
    },
    [compare],
  );

  const value = useMemo<ShopTools>(
    () => ({
      quickView,
      openQuickView: setQuickView,
      closeQuickView: () => setQuickView(null),
      compare,
      isComparing,
      toggleCompare,
      removeCompare: (id) => compareStore.set(compare.filter((c) => c.id !== id)),
      clearCompare: () => {
        compareStore.set([]);
        setCompareOpen(false);
      },
      compareOpen,
      setCompareOpen,
      searchOpen,
      setSearchOpen,
    }),
    [quickView, compare, isComparing, toggleCompare, compareOpen, searchOpen],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShopTools() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useShopTools must be used inside ShopToolsProvider");
  return ctx;
}
