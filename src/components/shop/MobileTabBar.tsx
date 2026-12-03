"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, LayoutGrid, Search, ShoppingCart } from "lucide-react";
import { useShopTools } from "@/context/ShopToolsContext";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";

/** Fixed bottom tab bar for phones and small tablets. */
export default function MobileTabBar() {
  const pathname = usePathname();
  const { setSearchOpen } = useShopTools();
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();

  const item = (active: boolean) =>
    `relative flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold uppercase tracking-wide transition ${
      active ? "text-[#0066ff] dark:text-[#5c9dff]" : "text-slate-500 dark:text-white/60"
    }`;

  const badge = (n: number) =>
    n > 0 ? (
      <span className="absolute right-[calc(50%-18px)] top-1 grid h-4 min-w-4 place-items-center rounded-full bg-[#0066ff] px-1 text-[9px] font-bold text-white">
        {n > 99 ? "99+" : n}
      </span>
    ) : null;

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-[60] flex border-t border-gray-200 bg-white/95 dark:border-white/10 dark:bg-[#05070c]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <Link href="/" className={item(pathname === "/")}>
        <Home size={20} /> Home
      </Link>
      <Link href="/shop" className={item(pathname.startsWith("/shop"))}>
        <LayoutGrid size={20} /> Shop
      </Link>
      <button type="button" onClick={() => setSearchOpen(true)} className={item(false)}>
        <Search size={20} /> Search
      </button>
      <Link href="/wishlist" className={item(pathname.startsWith("/wishlist"))}>
        <Heart size={20} /> Saved
        {badge(wishCount)}
      </Link>
      <Link href="/cart" className={item(pathname.startsWith("/cart"))}>
        <ShoppingCart size={20} /> Cart
        {badge(cartCount)}
      </Link>
    </nav>
  );
}
