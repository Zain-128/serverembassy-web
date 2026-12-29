import { notFound } from "next/navigation";
import { ApiError } from "@/lib/api/client";

/**
 * Load data for a page, showing the 404 page ONLY when the API says the item
 * does not exist (HTTP 404/410).
 *
 * Any other failure (timeout, 5xx, network error) is retried once and then
 * re-thrown, so the page answers with a temporary 5xx. Google retries a 5xx
 * later and keeps the page indexed; a 404 tells Google the page is gone and it
 * drops it. Catching every error as notFound() is what turned thousands of live
 * products into "Not found (404)" in Search Console whenever the API was slow.
 */
export async function loadOr404<T>(load: () => Promise<T>): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await load();
    } catch (err) {
      if (err instanceof ApiError && (err.status === 404 || err.status === 410)) notFound();
      lastError = err;
      if (attempt === 0) await new Promise((r) => setTimeout(r, 500));
    }
  }
  throw lastError;
}
