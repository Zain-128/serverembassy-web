import type { Banner, Brand, Category, CmsPage, Product, StoreSettings } from "@/types/store";
import { STORE_CONTACT } from "./constants/contact";

type ApiProduct = {
  id: string;
  sku: string;
  mpn?: string;
  gtin?: string;
  slug: string;
  title: string;
  brandId: string;
  categoryId: string;
  brand?: { id: string; slug: string; name: string };
  category?: { id: string; slug: string; name: string; icon?: string };
  price: number;
  compareAtPrice?: number | null;
  stock: number;
  weightLbs?: number;
  condition?: string;
  warranty?: string;
  description?: string;
  detailDescription?: string;
  metaTitle?: string;
  metaDescription?: string;
  features?: string[];
  specs?: Array<{ label: string; value: string }>;
  featured?: boolean;
  isDeal?: boolean;
  dealEndsAt?: string | null;
  status?: string;
  published?: boolean;
  images?: Array<{ url: string; altText?: string; isPrimary?: boolean }>;
  image?: string;
  imageLink?: string;
};

const conditionMap: Record<string, Product["condition"]> = {
  new: "New",
  certified_refurbished: "Certified Refurbished",
  used: "Used",
};

export function mapProduct(p: ApiProduct): Product {
  const images = p.images ?? [];
  const primaryImg =
    images.find((img) => img.isPrimary)?.url ||
    images[0]?.url ||
    p.image ||
    p.imageLink;

  return {
    id: p.id,
    sku: p.sku,
    mpn: p.mpn,
    gtin: p.gtin,
    slug: p.slug,
    title: p.title,
    brandId: p.brandId,
    categoryId: p.categoryId,
    brand: p.brand,
    category: p.category,
    price: p.price,
    compareAtPrice: p.compareAtPrice ?? null,
    stock: p.stock,
    weightLbs: p.weightLbs ?? 1,
    condition: conditionMap[p.condition ?? "new"] ?? "New",
    warranty: p.warranty ?? "30 Days",
    rating: 0,
    reviewCount: 0,
    description: p.description ?? "",
    detailDescription: p.detailDescription ?? "",
    metaTitle: p.metaTitle ?? "",
    metaDescription: p.metaDescription ?? "",
    features: p.features ?? [],
    specs: p.specs ?? [],
    featured: p.featured ?? false,
    deal: p.isDeal ?? false,
    dealEndsAt: p.dealEndsAt ?? null,
    published: p.published ?? p.status === "published",
    images,
    image: primaryImg || undefined,
  };
}

export function mapCategory(c: Record<string, unknown>): Category {
  return {
    id: String(c.id),
    name: String(c.name ?? ""),
    slug: String(c.slug ?? ""),
    parentId: c.parentId ? String(c.parentId) : null,
    description: String(c.description ?? ""),
    bannerTitle: String(c.bannerTitle ?? c.name ?? ""),
    bannerSubtitle: String(c.bannerSubtitle ?? ""),
    showOnHomepage: Boolean(c.showOnHomepage),
    sortOrder: Number(c.sortOrder ?? 0),
    icon: c.icon ? String(c.icon) : "network",
    children: Array.isArray(c.children)
      ? (c.children as Record<string, unknown>[]).map(mapCategory)
      : undefined,
  };
}

export function mapBrand(b: Record<string, unknown>): Brand {
  return {
    id: String(b.id),
    slug: b.slug ? String(b.slug) : undefined,
    name: String(b.name ?? ""),
    featured: Boolean(b.featured),
  };
}

export function mapBanner(b: Record<string, unknown>): Banner {
  const ctaVal = String(b.ctaLabel ?? b.cta ?? "Shop Now");
  return {
    id: String(b.id),
    title: String(b.title ?? ""),
    subtitle: String(b.subtitle ?? ""),
    cta: ctaVal,
    ctaLabel: ctaVal,
    href: String(b.href ?? "/shop"),
    imageUrl: b.imageUrl ? String(b.imageUrl) : undefined,
    size: (b.size as Banner["size"]) ?? "half",
    sortOrder: Number(b.sortOrder ?? 0),
    active: Boolean(b.active ?? true),
  };
}

export function mapSettings(s: Record<string, unknown>): StoreSettings {
  const rawName = String(s.storeName || "");
  const name = (!rawName || rawName === "Server Embassy") ? STORE_CONTACT.companyName : rawName;
  const rawPhone = String(s.phone || "");
  const phone = (!rawPhone || rawPhone.includes("727")) ? STORE_CONTACT.phone : rawPhone;
  const rawEmail = String(s.supportEmail || s.email || "");
  const email = (!rawEmail || rawEmail.includes("serverembassy.com")) ? STORE_CONTACT.email : rawEmail;
  const rawAddress = String(s.address || "");
  const address = (!rawAddress || rawAddress.includes("St. Petersburg")) ? STORE_CONTACT.address : rawAddress;

  return {
    name,
    tagline: String(s.tagline || STORE_CONTACT.tagline),
    phone,
    email,
    address,
    hours: String(s.hours || STORE_CONTACT.hours),
    freeShippingThreshold: Number(s.freeShippingThreshold ?? 199),
    freeShippingLabel: String(
      s.freeShippingLabel ?? "Free shipping on orders over $199",
    ),
    taxRate: Number(s.taxRate ?? 0.07),
  };
}

export function mapCmsPage(p: Record<string, unknown>): CmsPage {
  let body = String(p.body ?? "");
  // Replace legacy or outdated phone numbers with the unified contact phone
  body = body.replace(/\(?303\)?[\s.-]?847[\s.-]?0120/g, STORE_CONTACT.phone);
  // Harmonize state jurisdiction with corporate headquarters (Orlando, FL)
  body = body.replace(/State of Colorado/g, "State of Florida");
  return {
    slug: String(p.slug ?? ""),
    title: String(p.title ?? ""),
    body,
  };
}
