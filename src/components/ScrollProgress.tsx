"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin Power Line blue bar along the top edge that fills as the page scrolls. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-[#0066ff] via-[#3d8bff] to-[#ffcc00]"
    />
  );
}
