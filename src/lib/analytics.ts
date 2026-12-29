// Google Analytics 4 for powerlinedevices.com. The Measurement ID is public (it is
// in every page's HTML), so it lives here as the default; NEXT_PUBLIC_GA_ID can
// override it, and NEXT_PUBLIC_GA_ID="off" turns tracking off.
import type { Product } from "@/types/store";

const FALLBACK_GA_ID = "G-M3SWTZYN65";
const fromEnv = process.env.NEXT_PUBLIC_GA_ID?.trim();
export const GA_ID = fromEnv === "off" ? "" : fromEnv || FALLBACK_GA_ID;

type GtagParams = Record<string, unknown>;
declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: GtagParams) => void;
  }
}

/** Sends a GA4 event. Does nothing on the server or when the tag isn't loaded. */
export function track(name: string, params: GtagParams = {}) {
  if (typeof window === "undefined" || !GA_ID || typeof window.gtag !== "function") return;
  try {
    window.gtag("event", name, params);
  } catch {
    // Analytics must never break the page.
  }
}

/** GA4 item from a catalog product (the part number is the item id buyers search for). */
export function gaItem(product: Product, qty = 1) {
  return {
    item_id: product.mpn || product.sku || product.id,
    item_name: product.title,
    item_brand: product.brand?.name,
    item_category: product.category?.name,
    price: product.price,
    quantity: qty,
  };
}

/** A quote, RFQ or contact form was sent. form names: quote, bulk_inquiry, b2b_bulk_quote, contact. */
export function trackLead(form: string, extra: GtagParams = {}) {
  track("generate_lead", { form_name: form, ...extra });
}
