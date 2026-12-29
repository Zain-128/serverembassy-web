"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import ProductGallery from "@/components/showcase/ProductGallery";
import SectionHeader from "@/components/ui/SectionHeader";
import { formatMoney } from "@/lib/format";
import { EASE } from "@/lib/motion";
import type { Product } from "@/types/store";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { ShieldCheck, Star, Truck, RefreshCcw, Minus, Plus, Heart } from "lucide-react";
import BulkInquiryForm from "@/components/BulkInquiryForm";

export default function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const brand = product.brand;
  const category = product.category;
  const { add } = useCart();
  const { isWishlisted, toggle: toggleWishlist } = useWishlist();
  const favorited = isWishlisted(product.id);
  const router = useRouter();
  const [tab, setTab] = useState("description");
  const [qty, setQty] = useState(1);

  const setQtyClamped = (n: number) => setQty(Math.min(99, Math.max(1, n)));

  const handleBuyNow = () => {
    add(product.id, qty, product);
    router.push("/checkout");
  };

  return (
    <div className="container-se py-8">
      <motion.p
        className="text-sm text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Link href="/" className="hover:text-brand">Home</Link> / <Link href="/shop" className="hover:text-brand">Shop</Link>
        {category ? (
          <>
            {" / "}
            <Link href={`/shop/${category.slug}`} className="hover:text-brand">{category.name}</Link>
          </>
        ) : null}
      </motion.p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <ProductGallery product={product} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
        >
          <div className="flex flex-wrap items-center gap-2 text-sm">
            {brand ? (
              <Link href={`/shop?brand=${brand.slug}`} className="font-bold text-[#0066ff] hover:underline">
                {brand.name}
              </Link>
            ) : null}
            <span className="rounded-full border border-line px-2.5 py-0.5 text-xs font-semibold text-navy">{product.condition}</span>
          </div>
          <h1 className="mt-3 text-2xl font-bold leading-tight text-navy md:text-[1.85rem]">{product.title}</h1>

          <div className="mt-3 flex items-center gap-2 text-sm text-muted">
            {(product.reviewCount ?? 0) > 0 && (product.rating ?? 0) > 0 ? (
              <>
                <Star size={15} className="fill-amber-400 text-amber-400" />
                <span className="font-medium text-navy">
                  {product.rating.toFixed(1)}
                </span>
                <span>·</span>
                <span>{product.reviewCount} reviews</span>
              </>
            ) : (
              <span className="text-xs text-muted font-medium">
                Bench-tested enterprise hardware
              </span>
            )}
          </div>

          <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-y border-line py-4 text-sm">
            <div>
              <dt className="text-xs text-muted">SKU</dt>
              <dd className="mt-0.5 font-mono font-semibold text-navy">{product.sku}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Availability</dt>
              <dd className={`mt-0.5 font-semibold ${product.stock > 0 ? "text-green-600" : "text-sale"}`}>
                {product.stock > 0 ? "In stock" : "Out of stock"}
              </dd>
            </div>
            {product.warranty ? (
              <div>
                <dt className="text-xs text-muted">Warranty</dt>
                <dd className="mt-0.5 font-semibold text-navy">{product.warranty}</dd>
              </div>
            ) : null}
          </dl>

          <div className="mt-5 flex items-end gap-3">
            <p className="font-display text-4xl font-bold tracking-tight text-navy">{formatMoney(product.price)}</p>
            {product.compareAtPrice && product.compareAtPrice > product.price ? (
              <p className="pb-1 text-muted line-through">{formatMoney(product.compareAtPrice)}</p>
            ) : null}
          </div>

          <ul className="mt-5 space-y-1.5 pl-1 text-sm text-ink/80">
            {product.features.map((f) => (
              <li key={f} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-line bg-white shadow-soft">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQtyClamped(qty - 1)}
                className="grid h-11 w-11 place-items-center rounded-l-full text-navy transition-colors hover:bg-page"
              >
                <Minus size={15} />
              </button>
              <span className="w-10 text-center font-semibold tabular-nums">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQtyClamped(qty + 1)}
                className="grid h-11 w-11 place-items-center rounded-r-full text-navy transition-colors hover:bg-page"
              >
                <Plus size={15} />
              </button>
            </div>
            <AddToCartButton productId={product.id} product={product} label="Add to Cart" className="btn btn-primary" onAdd={() => {}} qty={qty} />
            <button type="button" className="btn btn-dark" onClick={handleBuyNow}>
              Buy Now
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id, product.title)}
              className={`grid h-11 w-11 place-items-center rounded-full border transition-all ${
                favorited
                  ? "border-red-200 bg-red-50 text-red-500 shadow-sm"
                  : "border-line bg-white text-slate-700 hover:border-red-300 hover:text-red-500"
              }`}
              title={favorited ? "Remove from wishlist" : "Add to wishlist"}
              aria-label={favorited ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart size={18} className={favorited ? "fill-red-500 text-red-500" : ""} />
            </button>
          </div>

          <ul className="mt-7 divide-y divide-line rounded-2xl border border-line bg-white text-sm">
            {[
              { icon: Truck, title: "Free ground shipping", note: "On US orders over $199" },
              { icon: ShieldCheck, title: product.warranty || "Warranty", note: "See warranty policy" },
              { icon: RefreshCcw, title: "30-day returns", note: "RMA required" },
            ].map(({ icon: Icon, title, note }) => (
              <li key={title} className="flex items-center gap-3 px-4 py-3">
                <Icon size={17} className="shrink-0 text-[#0066ff]" />
                <span className="font-semibold text-navy">{title}</span>
                <span className="ml-auto text-right text-muted">{note}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="mt-14 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <motion.div
        className="overflow-hidden rounded-2xl border border-line bg-white"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="flex flex-wrap gap-1 border-b border-line p-2">
          {["description", "specs", "reviews", "shipping"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition-all duration-200 ${
                tab === id
                  ? "bg-[#0066ff] text-white"
                  : "text-muted hover:bg-page hover:text-navy"
              }`}
            >
              {id === "specs" ? "Specifications" : id}
            </button>
          ))}
        </div>
        <div className="p-6 text-sm leading-relaxed md:p-8">
          {tab === "description" ? (
            product.detailDescription?.trim() ? (
              <div className="max-w-3xl space-y-3 text-ink/85">
                {product.detailDescription.split(/\n{2,}/).map((para, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {para.trim()}
                  </p>
                ))}
              </div>
            ) : (
              <p className="max-w-3xl text-ink/85">{product.description}</p>
            )
          ) : null}
          {tab === "specs" ? (
            <table className="w-full max-w-xl">
              <tbody>
                {product.specs.map((row) => (
                  <tr key={row.label} className="border-b border-line">
                    <td className="w-2/5 py-2.5 font-medium text-navy">{row.label}</td>
                    <td className="py-2.5 text-muted">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
          {tab === "reviews" ? (
            <div className="mx-auto max-w-xl text-center py-6">
              <p className="font-medium text-navy">No customer reviews yet</p>
              <p className="mt-1 text-muted">
                Be the first to review this SKU after purchase and help other teams shop with confidence.
              </p>
            </div>
          ) : null}
          {tab === "shipping" ? (
            <div className="max-w-xl space-y-3">
              <p>Standard 3–7 business days, expedited 1–3 days.</p>
              <p className="rounded-xl bg-page/60 p-3 text-ink/85">
                Free shipping unlocks at $199 for qualifying US orders. Weight: {product.weightLbs} lbs.
              </p>
            </div>
          ) : null}
        </div>
      </motion.div>
      <BulkInquiryForm productTitle={product.title} sku={product.sku} />
      </div>

      {related.length ? (
        <section className="mt-12">
          <SectionHeader
            eyebrow="Keep exploring"
            title="Related products"
            description="Hardware our customers often pair with this item."
            href={`/shop${category ? `/${category.slug}` : ""}`}
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {related.map((item, i) => (
              <Reveal key={item.id} delay={(i % 4) * 80}>
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}