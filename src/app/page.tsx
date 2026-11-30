"use client";

import HeroCarousel from "@/components/HeroCarousel";
import AfterHeroBand from "@/components/home/AfterHeroBand";
import PromoBanners from "@/components/PromoBanners";
import LatestDealsWeek from "@/components/home/LatestDealsWeek";
import PartsPromoBanner from "@/components/home/PartsPromoBanner";
import FeatureProducts from "@/components/home/FeatureProducts";
import GoodCategories from "@/components/home/GoodCategories";
import StartCtaBand from "@/components/home/StartCtaBand";
import InsideTheServer from "@/components/home/InsideTheServer";
import ShippingSection from "@/components/home/ShippingSection";
import ScrollReveal from "@/components/ScrollReveal";
import {
  useGetBannersQuery,
  useGetBrandsQuery,
  useGetHomepageCategoriesQuery,
  useGetProductsQuery,
} from "@/store/storeApi";
import { useTheme } from "@/context/ThemeContext";

export default function HomePage() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const { data: brands = [] } = useGetBrandsQuery();
  const { data: homepageCats = [] } = useGetHomepageCategoriesQuery();
  const { data: banners = [] } = useGetBannersQuery();
  const { data: featuredRes } = useGetProductsQuery({
    featured: true,
    limit: 8,
  });
  const { data: dealsRes, isLoading: dealsLoading } = useGetProductsQuery({
    deal: true,
    inStock: true,
    limit: 6,
  });
  const { data: topRes } = useGetProductsQuery({
    sort: "newest",
    inStock: true,
    limit: 12,
  });

  const rawTop = topRes?.items ?? [];
  const featured = featuredRes?.items?.length ? featuredRes.items : rawTop.slice(0, 8);
  const deals = dealsRes?.items?.length ? dealsRes.items : rawTop.slice(0, 6);

  return (
    <div className={`transition-colors duration-300 ${isLight ? "bg-white text-[#0b1220]" : "bg-[#05070c] text-white"}`}>
      {/* 1. Hero Carousel */}
      <HeroCarousel
        banners={banners}
        featured={featured[0]}
        products={[...featured, ...rawTop].slice(0, 6)}
      />

      {/* 2. Brand Strip, Feature Trio, Mid Headline, Promo Pair */}
      <AfterHeroBand
        brands={brands}
        banners={banners}
        products={[...featured, ...rawTop].slice(0, 4)}
        theme={theme}
      />

      {/* 2.5 Promotional Grid Banners */}
      <ScrollReveal>
        <PromoBanners banners={banners} />
      </ScrollReveal>

      {/* 3. Latest Deals For This Week */}
      {dealsLoading ? (
        <section className={isLight ? "bg-white py-14" : "bg-[#05070c] py-14"}>
          <div className="container-se h-64 animate-pulse rounded-xl bg-gray-200/50 dark:bg-white/5" />
        </section>
      ) : (
        <ScrollReveal>
          <LatestDealsWeek products={deals} theme={theme} />
        </ScrollReveal>
      )}

      {/* 4. Parts Promo Banner */}
      <ScrollReveal>
        <PartsPromoBanner theme={theme} />
      </ScrollReveal>

      {/* 5. Feature Products */}
      <ScrollReveal>
        <FeatureProducts
          categories={homepageCats}
          fallbackProducts={featured}
          theme={theme}
        />
      </ScrollReveal>

      {/* 5.5 Scroll-driven 3D server teardown linking to part categories */}
      <InsideTheServer />

      {/* 6. Good Categories */}
      <ScrollReveal>
        <GoodCategories categories={homepageCats} theme={theme} />
      </ScrollReveal>

      {/* 6.5 Shipping reach with 3D globe */}
      <ShippingSection theme={theme} />

      {/* 7. Don't Know Where To Start ? CTA Band */}
      <ScrollReveal>
        <StartCtaBand theme={theme} />
      </ScrollReveal>
    </div>
  );
}
