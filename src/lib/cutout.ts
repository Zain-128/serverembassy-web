/**
 * Removes the plain white studio background from a product photo, in the
 * browser, and trims the empty margin so the product fills its frame.
 *
 * Only white connected to the photo's edges is removed (flood fill), so white
 * labels and panels on the product itself stay. Returns null when the photo
 * has no plain background or its pixels can't be read.
 */

const MAX_SIDE = 640;
const cache = new Map<string, Promise<string | null>>();

export function cutout(img: HTMLImageElement, key: string): Promise<string | null> {
  let job = cache.get(key);
  if (!job) {
    job = removeBackdrop(img).catch(() => null);
    cache.set(key, job);
  }
  return job;
}

async function removeBackdrop(img: HTMLImageElement): Promise<string | null> {
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, w, h);
  const image = ctx.getImageData(0, 0, w, h); // throws if the image is cross-origin without CORS
  const px = image.data;

  const isBackdrop = (p: number) => {
    const i = p * 4;
    if (px[i + 3] < 10) return true;
    const lo = Math.min(px[i], px[i + 1], px[i + 2]);
    const hi = Math.max(px[i], px[i + 1], px[i + 2]);
    // Strict on purpose: at lower values the fill eats into white and silver hardware.
    return lo >= 250 && hi - lo <= 14;
  };

  // 1. Flood fill inwards from every edge pixel that looks like backdrop.
  const bg = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;
  const visit = (p: number) => {
    if (!bg[p] && isBackdrop(p)) {
      bg[p] = 1;
      queue[tail++] = p;
    }
  };
  for (let x = 0; x < w; x++) {
    visit(x);
    visit((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    visit(y * w);
    visit(y * w + w - 1);
  }
  if (tail < (w + h) * 2 * 0.5) return null; // not a plain backdrop
  while (head < tail) {
    const p = queue[head++];
    const x = p % w;
    if (x > 0) visit(p - 1);
    if (x < w - 1) visit(p + 1);
    if (p >= w) visit(p - w);
    if (p < w * (h - 1)) visit(p + w);
  }

  // 2. Clear it, and un-mix the white fringe on the pixels next to it.
  let left = w;
  let right = 0;
  let top = h;
  let bottom = 0;
  for (let p = 0; p < w * h; p++) {
    const i = p * 4;
    if (bg[p]) {
      px[i + 3] = 0;
      continue;
    }
    const x = p % w;
    const y = (p - x) / w;
    if (x < left) left = x;
    if (x > right) right = x;
    if (y < top) top = y;
    if (y > bottom) bottom = y;
    const edge =
      (x > 0 && bg[p - 1]) || (x < w - 1 && bg[p + 1]) || (y > 0 && bg[p - w]) || (y < h - 1 && bg[p + w]) ||
      (x > 1 && bg[p - 2]) || (x < w - 2 && bg[p + 2]) || (y > 1 && bg[p - 2 * w]) || (y < h - 2 && bg[p + 2 * w]);
    if (!edge) continue;
    const a = Math.min(1, (255 - Math.min(px[i], px[i + 1], px[i + 2])) / 110);
    for (let c = 0; c < 3; c++) px[i + c] = Math.max(0, (px[i + c] - 255 * (1 - a)) / Math.max(a, 0.05));
    px[i + 3] = a * 255;
  }
  if (right <= left || bottom <= top) return null;
  ctx.putImageData(image, 0, 0);

  // 3. Trim to the product.
  const out = document.createElement("canvas");
  out.width = right - left + 1;
  out.height = bottom - top + 1;
  out.getContext("2d")?.drawImage(canvas, -left, -top);
  const blob = await new Promise<Blob | null>((resolve) => out.toBlob(resolve, "image/webp", 0.9));
  return blob ? URL.createObjectURL(blob) : null;
}
