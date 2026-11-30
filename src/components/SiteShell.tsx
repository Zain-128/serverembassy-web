import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import QuickViewModal from "@/components/shop/QuickViewModal";
import CompareTray from "@/components/shop/CompareTray";
import SearchPalette from "@/components/shop/SearchPalette";
import MobileTabBar from "@/components/shop/MobileTabBar";
import type { ReactNode } from "react";

export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <Header />
      <main>
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      {/* keeps the mobile tab bar from covering the footer */}
      <div className="h-16 lg:hidden" aria-hidden />
      <MobileTabBar />
      <CompareTray />
      <QuickViewModal />
      <SearchPalette />
    </>
  );
}
