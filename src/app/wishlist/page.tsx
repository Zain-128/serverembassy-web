"use client";

import { Heart, Trash2 } from "lucide-react";
import PageBanner from "@/components/ui/PageBanner";
import { StateBox } from "@/components/ui/States";
import { useWishlist } from "@/lib/wishlist";
import { useGetProductsByIdsQuery, useGetProductsQuery } from "@/store/storeApi";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types/store";

export default function WishlistPage() {
  const { items: wishlistIds, count, clear } = useWishlist();

  const { data: apiProducts = [] } = useGetProductsByIdsQuery(wishlistIds, {
    skip: wishlistIds.length === 0,
  });

  const { data: catalogRes } = useGetProductsQuery(undefined, {
    skip: wishlistIds.length === 0 || apiProducts.length > 0,
  });

  const catalogItems = catalogRes?.items ?? [];
  const allAvailable = [...apiProducts, ...catalogItems];

  // Map product IDs to product objects and deduplicate
  const wishlistedProducts: Product[] = wishlistIds
    .map((id) => allAvailable.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .filter((p, idx, arr) => arr.findIndex((item) => item.id === p.id) === idx);

  return (
    <>
      <PageBanner
        compact
        title="My wishlist"
        description={count > 0 ? `${count} saved ${count === 1 ? "product" : "products"}` : "Save hardware here to find it again quickly."}
        crumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]}
        aside={
          count > 0 ? (
            <button
              type="button"
              onClick={clear}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/10"
            >
              <Trash2 size={14} /> Clear wishlist
            </button>
          ) : null
        }
      />
    <div className="container-se py-12">
      {count === 0 ? (
        <StateBox
          icon={<Heart size={26} />}
          title="Your wishlist is empty"
          body="Tap the heart on any product to save it here."
          cta={{ label: "Browse the shop", href: "/shop" }}
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {wishlistedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
    </>
  );
}
