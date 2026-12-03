"use client";

import { useCallback, useState } from "react";
import { cutout } from "@/lib/cutout";

/**
 * Product photo with its white studio background removed. The original is in
 * the server HTML (for search engines) and is swapped once processed; photos
 * that can't be processed are shown as they are, on a white tile.
 */
export default function ProductCutout({
  src,
  alt,
  className = "",
  onMissing,
}: {
  src: string;
  alt: string;
  className?: string;
  onMissing?: () => void;
}) {
  const url = src.replace(/^http:\/\//i, "https://");
  const [result, setResult] = useState<string | null>(null);
  const [plain, setPlain] = useState(false);
  const [cors, setCors] = useState(true);

  const run = useCallback(
    (img: HTMLImageElement) => {
      if (!img.naturalWidth || img.src.startsWith("blob:")) return;
      void cutout(img, url).then((r) => (r ? setResult(r) : setPlain(true)));
    },
    [url],
  );

  // The photo may finish loading before React attaches onLoad.
  const ref = useCallback(
    (img: HTMLImageElement | null) => {
      if (img?.complete) run(img);
    },
    [run],
  );

  return (
    // Plain <img>: next/image can't take the processed blob, and image optimisation is off anyway.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={result ?? url}
      alt={alt}
      loading="lazy"
      decoding="async"
      crossOrigin={cors ? "anonymous" : undefined}
      onLoad={(e) => run(e.currentTarget)}
      onError={() => {
        if (cors) {
          setCors(false); // retry as a normal image
          setPlain(true);
        } else onMissing?.();
      }}
      className={`object-contain transition-[opacity,transform] duration-500 ease-out ${result || plain ? "opacity-100" : "opacity-0"} ${
        plain && !result ? "rounded-lg bg-[#ffffff] p-2" : ""
      } ${className}`}
    />
  );
}
