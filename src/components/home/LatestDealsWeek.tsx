"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/types/store";
import ProductCard from "@/components/ProductCard";

function endOfWeekUtc(): Date {
  const now = new Date();
  const day = now.getUTCDay();
  const daysUntilSunday = day === 0 ? 0 : 7 - day;
  const end = new Date(now);
  end.setUTCDate(now.getUTCDate() + daysUntilSunday);
  end.setUTCHours(23, 59, 59, 999);
  return end;
}

function pad(n: number) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function useCountdown(targetIso: string | null) {
  const target = useMemo(() => {
    if (targetIso) {
      const d = new Date(targetIso);
      if (!Number.isNaN(d.getTime())) return d;
    }
    return endOfWeekUtc();
  }, [targetIso]);

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = Math.max(0, target.getTime() - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);

  return `${pad(days)} : ${pad(hours)} : ${pad(minutes)} : ${pad(seconds)}`;
}

import { useGetProductsQuery } from "@/store/storeApi";


export default function LatestDealsWeek({
  products = [],
  theme = "dark",
}: {
  products?: Product[];
  theme?: "dark" | "light";
}) {
  const isLight = theme === "light";
  
  const { data: dealsRes } = useGetProductsQuery({ deal: true, limit: 6 });
  const { data: fallbackRes } = useGetProductsQuery({ limit: 6 }, { skip: Boolean(dealsRes?.items?.length) });

  const apiDeals = dealsRes?.items?.length ? dealsRes.items : fallbackRes?.items ?? [];
  const list = apiDeals.length > 0 ? apiDeals.slice(0, 6) : products.slice(0, 6);

  const endsAt =
    list
      .map((p) => p.dealEndsAt)
      .filter((v): v is string => Boolean(v))
      .sort()[0] ?? null;
  const clock = useCountdown(endsAt);

  if (!list.length) return null;

  return (
    <section id="deals" className={isLight ? "bg-[#f8fafc] text-[#0b1220]" : "bg-[#05070c] text-white"}>
      <div className="container-se py-12 md:py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2
            className={`font-display text-xl font-bold uppercase tracking-[0.04em] sm:text-2xl ${
              isLight ? "text-[#0066ff]" : "text-white"
            }`}
          >
            Latest Deals for This Week
          </h2>
          <div
            className="rounded-full bg-brand px-4 py-2 font-mono text-sm font-semibold tracking-wide text-white tabular-nums shadow-[0_8px_24px_rgba(37,99,235,0.35)]"
            aria-label={`Deal ends in ${clock}`}
          >
            {clock}
          </div>
        </div>

        <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {list.map((product) => (
            <div key={product.id} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-auto">
              <ProductCard product={product} compact />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
