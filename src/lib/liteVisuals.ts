let liteCache: boolean | null = null;

/** True when WebGL scenes should be skipped (reduced motion or no WebGL). Cached per page load. */
export function prefersLiteVisuals(): boolean {
  if (typeof window === "undefined") return true;
  if (liteCache !== null) return liteCache;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return (liteCache = true);
  try {
    const canvas = document.createElement("canvas");
    liteCache = !(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    liteCache = true;
  }
  return liteCache;
}
