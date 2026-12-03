/** Scroll timing for the homepage server teardown (shared by the 3D scene and its part list). */

export const TEARDOWN_PARTS = ["lid", "cpu", "memory", "drives", "raid", "nic", "psu"] as const;
export type TeardownPart = (typeof TEARDOWN_PARTS)[number];

/** Fraction of the scroll during which each part moves out. */
export const TEARDOWN_WINDOW: Record<TeardownPart, [number, number]> = {
  lid: [0.02, 0.16],
  cpu: [0.16, 0.3],
  memory: [0.3, 0.44],
  drives: [0.44, 0.58],
  raid: [0.58, 0.7],
  nic: [0.7, 0.82],
  psu: [0.82, 0.94],
};

export function activePartAt(p: number): TeardownPart | null {
  for (const part of TEARDOWN_PARTS) {
    const [a, b] = TEARDOWN_WINDOW[part];
    if (p >= a && p < b) return part;
  }
  // Stay on the last part once everything is out.
  return p < TEARDOWN_WINDOW.lid[0] ? null : "psu";
}
