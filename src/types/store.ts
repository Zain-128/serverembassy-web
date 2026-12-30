export type ProductCondition = "New" | "Certified Refurbished" | "Used";

export type SpecRow = { label: string; value: string };

export type Category = {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  description: string;
  bannerTitle: string;
  bannerSubtitle: string;
  showOnHomepage: boolean;
  sortOrder: number;
  icon?: string;
  children?: Category[];
};

export type Brand = {
  id: string;
  slug?: string;
  name: string;
  featured: boolean;
};

export type ProductImage = {
  url: string;
  altText?: string;
  isPrimary?: boolean;
};

export type Product = {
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
  compareAtPrice: number | null;
  stock: number;
  weightLbs: number;
  condition: ProductCondition;
  warranty: string;
  rating: number;
  reviewCount: number;
  description: string;
  /** Long write-up for the product page; empty when not written yet. */
  detailDescription?: string;
  metaTitle?: string;
  metaDescription?: string;
  features: string[];
  specs: SpecRow[];
  featured: boolean;
  deal: boolean;
  dealEndsAt: string | null;
  published: boolean;
  images?: ProductImage[];
  image?: string;
};

export type Banner = {
  id: string;
  title: string;
  subtitle: string;
  cta?: string;
  ctaLabel?: string;
  href: string;
  imageUrl?: string;
  size: "hero" | "half" | "third";
  sortOrder: number;
  active: boolean;
};

export type CmsPage = {
  slug: string;
  title: string;
  body: string;
};

export type StoreSettings = {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  freeShippingThreshold: number;
  freeShippingLabel: string;
  taxRate: number;
};

export type ProductListResult = {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type ShippingRateOption = {
  code: string;
  carrier: string;
  serviceName: string;
  amount: number;
  originalAmount?: number;
  currency: string;
  estimatedDelivery?: string;
  transitDays?: string;
  isFree?: boolean;
  isFallback?: boolean;
};

export type ShippingRatesResponse = {
  store: string;
  configured: boolean;
  liveRates: boolean;
  fallbackUsed: boolean;
  message?: string;
  totalWeightLbs: number;
  freeShippingThreshold: number;
  freeShippingUnlocked: boolean;
  rates: ShippingRateOption[];
};

export type CustomerOrder = {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  subtotal: number;
  discount?: number;
  couponCode?: string;
  shippingCost: number;
  shippingMethodCode?: string;
  shippingMethodName?: string;
  tax: number;
  total: number;
  placedAt: string;
  shippingAddress?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    address?: string;
    streetAddress?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
    residential?: boolean;
    company?: string;
  };
  shipments?: Array<{
    carrier: string;
    trackingNumber: string;
    shippedAt?: string;
  }>;
  items: Array<{
    productId: string;
    sku: string;
  mpn?: string;
  gtin?: string;
    title: string;
    qty: number;
    unitPrice: number;
    lineTotal: number;
  }>;
};

export type Invite = {
  id: string;
  email: string;
  status: "pending" | "accepted" | "expired";
  createdAt: string;
};

export type InviteLeaderboardEntry = {
  id: string;
  /** Shortened by the API ("Alex C."): the leaderboard is public. */
  fullName: string;
  inviteCount: number;
};
