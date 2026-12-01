"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ShieldAlert, SlidersHorizontal, X } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS, getEligibleCatalogProducts } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import type { CategorySlug } from "@/types";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

interface CatalogExplorerProps {
  initialCategory?: CategorySlug | "all";
  initialQuery?: string;
  heading: string;
  subheading: string;
  hideCategoryTabs?: boolean;
}

export function CatalogExplorer({
  initialCategory = "all",
  initialQuery = "",
  heading,
  subheading,
  hideCategoryTabs = false,
}: CatalogExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(
    initialCategory
  );
  const [query, setQuery] = useState(initialQuery);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const liquorApproved = BUSINESS_CONFIG.compliance.liquorSalesApproved;
  const viewingLiquor = selectedCategory === "liquor";

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const basePool =
      selectedCategory === "liquor"
        ? PRODUCTS.filter((p) => p.category === "liquor")
        : selectedCategory === "all"
          ? getEligibleCatalogProducts()
          : PRODUCTS.filter((p) => p.category === selectedCategory);

    const matches = basePool.filter((product) => {
      if (onlyAvailable && !product.available) {
        return false;
      }
      if (!q) return true;
      const catName =
        CATEGORIES.find((c) => c.slug === product.category)?.name.toLowerCase() ?? "";
      return (
        product.name.toLowerCase().includes(q) ||
        product.subcategory.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        catName.includes(q)
      );
    });

    if (sortBy === "price-asc") {
      return [...matches].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...matches].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "name-asc") {
      return [...matches].sort((a, b) => a.name.localeCompare(b.name));
    }
    return matches;
  }, [selectedCategory, query, onlyAvailable, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#777777]">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[#087A58] hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-bold text-[#151515]">{heading}</li>
        </ol>
      </nav>

      <div className="mb-6 flex flex-col gap-4 border-b border-[#E6ECE9] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#151515] sm:text-3xl">
            {heading}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#777777] sm:text-base">
            {subheading}
          </p>
        </div>
        <p className="text-xs font-bold text-[#087A58] sm:text-sm" aria-live="polite">
          Showing {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
        </p>
      </div>

      {viewingLiquor && !liquorApproved && (
        <div
          role="note"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-[#B8E3D2] bg-[#EAF7F1] p-4 text-xs leading-relaxed text-[#064E42] sm:text-sm"
        >
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#087A58]" aria-hidden="true" />
          <div>
            <p className="font-bold">
              Liquor &amp; Alcoholic Beverages — Compliance Gate Active
            </p>
            <p className="mt-0.5 text-[#151515]/90">
              {BUSINESS_CONFIG.compliance.liquorPendingNotice}
            </p>
          </div>
        </div>
      )}

      {!hideCategoryTabs && (
        <div
          className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1"
          role="navigation"
          aria-label="Category filter"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={`min-h-[42px] shrink-0 rounded-full px-5 text-xs font-bold transition sm:text-sm ${
              selectedCategory === "all"
                ? "bg-[#064E42] text-white shadow-xs"
                : "border border-[#E6ECE9] bg-white text-[#151515] hover:border-[#087A58] hover:bg-[#EAF7F1]"
            }`}
          >
            All Eligible Products
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                aria-pressed={active}
                className={`min-h-[42px] shrink-0 rounded-full px-5 text-xs font-bold transition sm:text-sm ${
                  active
                    ? "bg-[#064E42] text-white shadow-xs"
                    : "border border-[#E6ECE9] bg-white text-[#151515] hover:border-[#087A58] hover:bg-[#EAF7F1]"
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>
      )}

      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-[#E6ECE9] bg-[#F7F8F7] p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <label htmlFor="catalog-search" className="visually-hidden">
            Filter products in this list
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#777777]"
            aria-hidden="true"
          />
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search items by name, subcategory, or category..."
            className="h-11 w-full rounded-full border border-[#E6ECE9] bg-white pr-10 pl-10 text-sm text-[#151515] placeholder:text-[#777777] focus:border-[#087A58]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1.5 text-[#777777] hover:bg-[#EAF7F1]"
              aria-label="Clear filter search"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#E6ECE9] bg-white px-4 text-xs font-semibold text-[#151515]">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="h-4 w-4 accent-[#087A58]"
            />
            <span>Available only</span>
          </label>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#087A58]" aria-hidden="true" />
            <label htmlFor="catalog-sort" className="visually-hidden">
              Sort products
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-[42px] rounded-full border border-[#E6ECE9] bg-white px-4 text-xs font-bold text-[#151515] sm:text-sm"
            >
              <option value="featured">Featured order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[#E6ECE9] bg-[#EAF7F1] px-6 py-14 text-center">
          <h2 className="mb-2 text-lg font-extrabold text-[#151515]">
            No matching products found
          </h2>
          <p className="mx-auto mb-5 max-w-md text-sm text-[#5E6461]">
            Try clearing your search filter or switching to another category from our Janakpur store.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setOnlyAvailable(false);
              setSelectedCategory("all");
            }}
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#064E42] px-6 text-sm font-bold text-white hover:bg-[#087A58]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
