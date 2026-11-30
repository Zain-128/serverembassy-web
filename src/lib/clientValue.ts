import { useSyncExternalStore } from "react";

const noSubscribe = () => () => {};

/**
 * Reads a browser-only value without a hydration mismatch: the server render
 * (and hydration) use `serverValue`, then the client value takes over.
 * `read` must return a primitive or a stable reference.
 */
export function useClientValue<T>(read: () => T, serverValue: T): T {
  return useSyncExternalStore(noSubscribe, read, () => serverValue);
}
