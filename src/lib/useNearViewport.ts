import { useEffect, useRef, useState } from "react";

/**
 * Becomes true once the element is within `margin` of the viewport and then
 * stays true. Used to mount WebGL scenes only when they are about to be seen.
 */
export function useNearViewport<T extends HTMLElement>(margin = "300px") {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin, near]);

  return [ref, near] as const;
}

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
