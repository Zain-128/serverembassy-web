"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Inertial wheel scrolling on desktop. Touch devices and reduced-motion users
 * keep native scrolling; dialogs and drawers scroll natively too.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const lenis = new Lenis({
      lerp: 0.12,
      allowNestedScroll: true,
      prevent: (node) => !!node.closest?.('[role="dialog"], [aria-modal="true"], [data-lenis-prevent]'),
    });

    let frame = 0;
    const tick = (time: number) => {
      if (document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
      lenis.raf(time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
