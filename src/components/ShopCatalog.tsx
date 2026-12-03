"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Settings2, SlidersHorizontal } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import PageBanner from "@/components/ui/PageBanner";
import Pagination from "@/components/Pagination";
import { ProductGridSkeleton } from "@/components/Skeleton";
import { StateBox } from "@/components/ui/States";
import { useGetBrandsQuery, useGetCategoryTreeQuery, useGetProductsQuery } from "@/store/storeApi";
import Link from "next/link";
import type { Category, ProductListResult } from "@/types/store";

type SortKey = "featured" | "price-asc" | "price-desc" | "latest";

const sortMap: Record<SortKey, "price_asc" | "price_desc" | "sku" | undefined> = {
  featured: undefined,
  "price-asc": "price_asc",
  "price-desc": "price_desc",
  latest: "sku",
};

const sortLabels: Record<SortKey, string> = {
  featured: "Default sorting",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  latest: "Sort by SKU",
};

const MAX_CATALOG_PRICE = 25000;

function activeFilterCount(props: { q?: string; categorySlug?: string; brandSlug?: string; maxPrice?: number; inStock?: boolean }) {
  let n = 0;
  if (props.brandSlug && props.brandSlug !== "all") n++;
  if (props.categorySlug && props.categorySlug !== "all") n++;
  if (props.maxPrice && props.maxPrice < MAX_CATALOG_PRICE) n++;
  if (props.inStock) n++;
  return n;
}

export default function ShopCatalog({
  categorySlug,
  title,
  description,
  initialData,
}: {
  categorySlug?: string;
  title: string;
  description?: string;
  initialData?: ProductListResult;
}) {
  const params = useSearchParams();
  const router = useRouter();
  const q = (params.get("q") ?? "").trim();
  const brandFromUrl = (params.get("brand") ?? "all").trim() || "all";
  const [brandSlug, setBrandSlug] = useState<string>(brandFromUrl);
  const [prevBrandFromUrl, setPrevBrandFromUrl] = useState<string>(brandFromUrl);
  if (prevBrandFromUrl !== brandFromUrl) {
    setPrevBrandFromUrl(brandFromUrl);
    setBrandSlug(brandFromUrl);
  }
  const [maxPrice, setMaxPrice] = useState(MAX_CATALOG_PRICE);
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState<SortKey>("featured");
  const [page, setPage] = useState(1);

  const filterKey = `${q}::${categorySlug}::${brandSlug}::${maxPrice}::${inStock}::${sort}`;
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  if (prevFilterKey !== filterKey) {
    setPrevFilterKey(filterKey);
    setPage(1);
  }

  const { data: brands = [] } = useGetBrandsQuery();
  const { data: categories = [] } = useGetCategoryTreeQuery();
  const { data: productRes, isFetching } = useGetProductsQuery({
    q: q || undefined,
    category: categorySlug,
    brand: brandSlug === "all" ? undefined : brandSlug,
    maxPrice: maxPrice >= MAX_CATALOG_PRICE ? undefined : maxPrice,
    inStock: inStock || undefined,
    sort: sortMap[sort],
    page,
    limit: 24,
  });
  const items = productRes?.items ?? (page === 1 && !q && brandSlug === "all" ? initialData?.items ?? [] : []);
  const totalPages = productRes?.totalPages ?? initialData?.totalPages ?? 1;
  const totalItems = productRes?.total ?? initialData?.total ?? items.length;

  const goToPage = (next: number) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const flatCategories = useMemo(() => {
    const out: Category[] = [];
    const walk = (nodes: Category[]) => {
      nodes.forEach((n) => {
        out.push(n);
        if (n.children?.length) walk(n.children);
      });
    };
    walk(categories);
    return out;
  }, [categories]);

  const activeCount = activeFilterCount({ brandSlug, categorySlug, maxPrice, inStock });

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [categoryQuery, setCategoryQuery] = useState("");
  const [isCategoryOpen, setIsCategoryOpen] = useState(true);
  const [isBrandOpen, setIsBrandOpen] = useState(true);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [isStockOpen, setIsStockOpen] = useState(true);

  return (
    <>
      <PageBanner
        compact
        title={title}
        description={description ? <p className="line-clamp-3">{description}</p> : undefined}
        crumbs={[
          { label: "Home", href: "/" },
          ...(title === "Shop" ? [{ label: "Shop" }] : [{ label: "Shop", href: "/shop" }, { label: title }]),
        ]}
      >
        {q ? (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm ring-1 ring-white/20">
            Results for <strong>{q}</strong>
            <Link href={categorySlug ? `/shop/${categorySlug}` : "/shop"} className="text-white/60 underline hover:text-white">
              clear
            </Link>
          </p>
        ) : null}
      </PageBanner>

    <div className="container-se py-8 md:py-10">
      <div className="grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
        {/* filters */}
        <aside className="h-fit overflow-hidden rounded-2xl border border-line bg-white">
          {/* Collapsed by default on phones so products come first; always open on desktop. */}
          <div
            onClick={() => setIsFilterOpen((prev) => !prev)}
            className="flex cursor-pointer select-none items-center justify-between px-5 py-4 lg:cursor-default lg:border-b lg:border-line"
          >
            <h2 className="flex items-center gap-2 font-display font-semibold text-navy">
              <SlidersHorizontal size={16} className="text-brand" /> Filters
              <ChevronDown
                size={18}
                className={`text-muted transition-transform duration-200 lg:hidden ${isFilterOpen ? "rotate-180" : ""}`}
              />
            </h2>
            {activeCount > 0 ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setBrandSlug("all");
                  setMaxPrice(MAX_CATALOG_PRICE);
                  setInStock(false);
                  const qs = new URLSearchParams(params.toString());
                  qs.delete("brand");
                  const path = categorySlug ? `/shop/${categorySlug}` : "/shop";
                  const query = qs.toString();
                  router.replace(query ? `${path}?${query}` : path, { scroll: false });
                }}
                className="rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-brand-dark"
              >
                Clear {activeCount}
              </button>
            ) : null}
          </div>

          <div className={isFilterOpen ? "" : "hidden lg:block"}>
            <div className="space-y-6 p-5">
              {/* Category */}
              <div className="border-b border-line/60 pb-5 last:border-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setIsCategoryOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between text-sm font-medium text-navy select-none"
                >
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Settings2 size={14} className="text-brand" /> Category
                  </span>
                  <ChevronDown
                    size={16}
                    className={`text-muted transition-transform duration-200 ${isCategoryOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isCategoryOpen && (
                  <>
                  <input
                    type="search"
                    value={categoryQuery}
                    onChange={(e) => setCategoryQuery(e.target.value)}
                    placeholder="Find a category"
                    aria-label="Find a category"
                    className="mt-3 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                  <div className="mt-2 max-h-72 space-y-0.5 overflow-y-auto pr-1" data-lenis-prevent>
                    <Link
                      href="/shop"
                      className={`block rounded-lg px-3 py-1.5 text-sm transition ${categorySlug ? "text-muted hover:bg-page hover:text-navy" : "bg-brand-soft font-semibold text-brand"}`}
                    >
                      All products
                    </Link>
                    {flatCategories
                      .filter((c) => !c.parentId || c.showOnHomepage)
                      .filter((c) => c.name.toLowerCase().includes(categoryQuery.trim().toLowerCase()))
                      .map((c) => (
                        <Link
                          key={c.id}
                          href={`/shop/${c.slug}`}
                          className={`block rounded-lg px-3 py-1.5 text-sm transition ${categorySlug === c.slug ? "bg-brand-soft font-semibold text-brand" : "text-muted hover:bg-page hover:text-navy"}`}
                        >
                          {c.name}
                        </Link>
                      ))}
                  </div>
                  </>
                )}
              </div>

              {/* Brand */}
              <div className="border-b border-line/60 pb-5 last:border-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setIsBrandOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between text-sm font-medium text-navy select-none"
                >
                  <span className="font-semibold">Brand</span>
                  <ChevronDown
                    size={16}
                    className={`text-muted transition-transform duration-200 ${isBrandOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isBrandOpen && (
                  <div className="relative mt-2.5">
                    <select
                      className="w-full appearance-none rounded-xl border border-line bg-white px-4 py-2.5 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                      value={brandSlug}
                      onChange={(e) => {
                        const next = e.target.value;
                        setBrandSlug(next);
                        const qs = new URLSearchParams(params.toString());
                        if (next === "all") qs.delete("brand");
                        else qs.set("brand", next);
                        const path = categorySlug ? `/shop/${categorySlug}` : "/shop";
                        const query = qs.toString();
                        router.replace(query ? `${path}?${query}` : path, { scroll: false });
                      }}
                    >
                      <option value="all">All brands</option>
                      {brands.map((b) => (
                        <option key={b.id} value={b.slug ?? b.id}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
                  </div>
                )}
              </div>

              {/* Max price */}
              <div className="border-b border-line/60 pb-5 last:border-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => setIsPriceOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between text-sm font-medium text-navy select-none"
                >
                  <div className="flex items-center gap-2 font-semibold">
                    <span>Max price</span>
                    <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-bold text-brand">
                      {maxPrice >= MAX_CATALOG_PRICE ? "Any Price" : `$${maxPrice.toLocaleString()}`}
                    </span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-muted transition-transform duration-200 ${isPriceOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isPriceOpen && (
                  <div className="mt-2.5">
                    <input
                      type="range"
                      min={100}
                      max={MAX_CATALOG_PRICE}
                      step={100}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="w-full accent-brand"
                    />
                    <div className="mt-1 flex justify-between text-[11px] text-muted">
                      <span>$100</span>
                      <span>$25,000+</span>
                    </div>
                  </div>
                )}
              </div>

              {/* In stock */}
              <div>
                <button
                  type="button"
                  onClick={() => setIsStockOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between text-sm font-medium text-navy select-none"
                >
                  <span className="font-semibold">Availability</span>
                  <ChevronDown
                    size={16}
                    className={`text-muted transition-transform duration-200 ${isStockOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isStockOpen && (
                  <label className="mt-2.5 flex cursor-pointer items-center gap-2.5 text-sm font-medium text-navy">
                    <input
                      type="checkbox"
                      checked={inStock}
                      onChange={(e) => setInStock(e.target.checked)}
                      className="size-4 accent-brand"
                    />
                    In stock only
                  </label>
                )}
              </div>
            </div>
          </div>
        </aside>

        {/* results */}
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              {isFetching && items.length === 0
                ? "Loading…"
                : `${totalItems.toLocaleString()} ${totalItems === 1 ? "product" : "products"}`}
            </p>
            <div className="relative">
              <select
                className="appearance-none rounded-full border border-line bg-white px-4 py-2 pr-10 text-sm outline-none transition focus:border-brand"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
              >
                {Object.entries(sortLabels).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
            </div>
          </div>

          {isFetching && items.length === 0 ? (
            <ProductGridSkeleton count={6} />
          ) : items.length === 0 ? (
            <StateBox
              title="No products found"
              body="Try adjusting your filters or search terms to see more hardware."
              cta={{ label: "Clear filters", href: "/shop" }}
            />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          {items.length > 0 ? <Pagination page={page} totalPages={totalPages} onChange={goToPage} /> : null}
        </div>
      </div>
    </div>
    </>
  );
}
