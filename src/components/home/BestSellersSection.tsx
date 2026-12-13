"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Wine } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

type BestSellerTabId =
  | "liquor"
  | "beer"
  | "whisky"
  | "rum"
  | "vodka"
  | "wine"
  | "grocery"
  | "spices-puja"
  | "daily-essentials"
  | "snacks";

const BEST_SELLER_TABS: readonly { id: BestSellerTabId; label: string; isLiquor?: boolean }[] = [
  { id: "liquor", label: "All Liquor", isLiquor: true },
  { id: "beer", label: "Beer", isLiquor: true },
  { id: "whisky", label: "Whisky", isLiquor: true },
  { id: "rum", label: "Rum", isLiquor: true },
  { id: "vodka", label: "Vodka", isLiquor: true },
  { id: "wine", label: "Wine", isLiquor: true },
  { id: "grocery", label: "Rice & Dal" },
  { id: "spices-puja", label: "Spices" },
  { id: "snacks", label: "Noodles & Snacks" },
  { id: "daily-essentials", label: "Home & Care" },
];

export function BestSellersSection() {
  const [activeTab, setActiveTab] = useState<BestSellerTabId>("snacks");

  const activeIsLiquorTab = BEST_SELLER_TABS.find((t) => t.id === activeTab)?.isLiquor;

  const filteredProducts = useMemo(() => {
    if (activeTab === "liquor") {
      return PRODUCTS.filter((p) => p.category === "liquor").slice(0, 5);
    }
    if (
      activeTab === "beer" ||
      activeTab === "whisky" ||
      activeTab === "rum" ||
      activeTab === "vodka" ||
      activeTab === "wine"
    ) {
      return PRODUCTS.filter(
        (p) =>
          p.category === "liquor" &&
          p.subcategory.toLowerCase() === activeTab
      );
    }
    return PRODUCTS.filter((p) => p.category === activeTab).slice(0, 5);
  }, [activeTab]);

  return (
    <section id="best-sellers" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-8 sm:px-6 sm:py-10">
      {/* Header Row matching Screenshot 5 */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div><p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.16em] text-[#FF3F5D]">More from our shelves</p><h2 className="text-2xl font-extrabold tracking-tight text-[#302b43] sm:text-3xl">Explore more in Janakpur</h2><p className="mt-1.5 text-sm text-[#77737c]">Browse another department and find something for the rest of your basket.</p></div>
          {activeIsLiquorTab && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F2] px-3 py-1 text-xs font-bold text-[#C92343]">
              <Wine className="h-3.5 w-3.5 text-[#FF3F5D]" aria-hidden="true" />
              <span>Local Spirits &amp; Chilled Beer</span>
            </span>
          )}
        </div>

        <Link
          href={activeIsLiquorTab ? "/categories/liquor" : `/categories/${activeTab}`}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#151515] pr-1.5 pl-4 text-xs font-bold text-white transition hover:bg-[#C92343] sm:text-sm"
        >
          <span>{activeIsLiquorTab ? "Explore Liquor" : "Show All"}</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#151515]">
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </Link>
      </div>

      {/* Rounded Pill Category Tabs (Screenshot 5) */}
      <div
        role="tablist"
        aria-label="Best sellers by category"
        className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1"
      >
        {BEST_SELLER_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] shrink-0 rounded-full px-5 text-xs font-bold transition sm:text-sm ${
                isActive
                  ? "bg-[#C92343] text-white shadow-xs"
                  : "border border-[#E6ECE9] bg-white text-[#151515] hover:border-[#FF3F5D] hover:bg-[#FFF0F2]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 5-Column Product Grid */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
