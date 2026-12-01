"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, ShieldAlert, Wine } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

type BestSellerTabId =
  | "liquor"
  | "beer"
  | "whisky"
  | "vodka"
  | "wine"
  | "grocery"
  | "bakery"
  | "snacks";

const BEST_SELLER_TABS: readonly { id: BestSellerTabId; label: string; isLiquor?: boolean }[] = [
  { id: "liquor", label: "Liquor", isLiquor: true },
  { id: "beer", label: "Beer", isLiquor: true },
  { id: "whisky", label: "Whisky", isLiquor: true },
  { id: "vodka", label: "Vodka", isLiquor: true },
  { id: "wine", label: "Wine", isLiquor: true },
  { id: "grocery", label: "Grocery" },
  { id: "bakery", label: "Bakery" },
  { id: "snacks", label: "Snacks" },
];

export function BestSellersSection() {
  const [activeTab, setActiveTab] = useState<BestSellerTabId>("liquor");

  const activeIsLiquorTab = BEST_SELLER_TABS.find((t) => t.id === activeTab)?.isLiquor;
  const liquorApproved = BUSINESS_CONFIG.compliance.liquorSalesApproved;

  const filteredProducts = useMemo(() => {
    if (activeTab === "liquor") {
      return PRODUCTS.filter((p) => p.category === "liquor");
    }
    if (activeTab === "beer" || activeTab === "whisky" || activeTab === "vodka" || activeTab === "wine") {
      return PRODUCTS.filter(
        (p) =>
          p.category === "liquor" &&
          p.subcategory.toLowerCase() === activeTab
      );
    }
    return PRODUCTS.filter((p) => p.category === activeTab).slice(0, 5);
  }, [activeTab]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
      {/* Header Row matching Screenshot 5 */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#151515] sm:text-3xl">
            Go Basket Best Sellers
          </h2>
          {activeIsLiquorTab && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF7F1] px-3 py-1 text-xs font-bold text-[#064E42]">
              <Wine className="h-3.5 w-3.5 text-[#087A58]" aria-hidden="true" />
              <span>21+ Regulated Catalog</span>
            </span>
          )}
        </div>

        <Link
          href={activeIsLiquorTab ? "/categories/liquor" : `/categories/${activeTab}`}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#151515] pr-1.5 pl-4 text-xs font-bold text-white transition hover:bg-[#064E42] sm:text-sm"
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
                  ? "bg-[#064E42] text-white shadow-xs"
                  : "border border-[#E6ECE9] bg-white text-[#151515] hover:border-[#087A58] hover:bg-[#EAF7F1]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Compliance Notice when Viewing Regulated Liquor Tabs before Legal Approval */}
      {activeIsLiquorTab && !liquorApproved && (
        <div
          role="note"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-[#B8E3D2] bg-[#EAF7F1] px-4 py-3.5 text-xs leading-relaxed text-[#064E42] sm:text-sm"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#087A58]" aria-hidden="true" />
          <div>
            <p className="font-bold">Regulated Category — Preview Mode Only</p>
            <p className="mt-0.5 text-[#151515]/85">
              {BUSINESS_CONFIG.compliance.liquorPendingNotice}
            </p>
          </div>
        </div>
      )}

      {/* 5-Column Product Grid */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
