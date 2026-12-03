"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import PageTransition from "@/components/PageTransition";

/** <main> wrapper. Inner pages get shared dark-theme tokens (see globals.css). */
export default function MainShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <main data-page={pathname === "/" ? "home" : "inner"} className="min-h-[60vh]">
      <PageTransition>{children}</PageTransition>
    </main>
  );
}
