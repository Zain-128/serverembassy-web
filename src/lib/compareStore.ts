import type { Product } from "@/types/store";

/** Products picked for comparison, persisted in localStorage. */

const KEY = "pl_compare";
export const COMPARE_LIMIT = 4;
const EMPTY: Product[] = [];

let items: Product[] | null = null;
const listeners = new Set<() => void>();

function load(): Product[] {
  if (items) return items;
  try {
    const raw = localStorage.getItem(KEY);
    items = raw ? (JSON.parse(raw) as Product[]).slice(0, COMPARE_LIMIT) : EMPTY;
  } catch {
    items = EMPTY;
  }
  return items;
}

function save(next: Product[]) {
  items = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage may be blocked */
  }
  listeners.forEach((l) => l());
}

export const compareStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot: load,
  getServerSnapshot: () => EMPTY,
  set: save,
};
